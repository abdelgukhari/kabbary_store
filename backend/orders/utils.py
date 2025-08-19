import requests
import logging
from django.conf import settings
from django.core.mail import send_mail
from typing import Optional, Dict, Any

# Set up logging
logger = logging.getLogger(__name__)

def format_phone_number(phone: str) -> str:
    """Format phone number for WhatsApp API"""
    # Remove all non-digit characters except +
    cleaned = ''.join(c for c in phone if c.isdigit() or c == '+')
    
    # Add + if not present
    if not cleaned.startswith('+'):
        cleaned = '+' + cleaned
    
    return cleaned

def send_whatsapp_notification(order, status_update=False) -> Dict[str, Any]:
    """
    Send WhatsApp notification for new orders or status updates
    Returns: Dict with success status and message details
    """
    
    if not settings.WHATSAPP_TOKEN or not settings.WHATSAPP_PHONE_NUMBER_ID:
        logger.warning("WhatsApp credentials not configured")
        return {
            'success': False,
            'error': 'WhatsApp credentials not configured',
            'fallback_sent': False
        }
    
    # WhatsApp Cloud API endpoint
    url = f"https://graph.facebook.com/v18.0/{settings.WHATSAPP_PHONE_NUMBER_ID}/messages"
    
    headers = {
        'Authorization': f'Bearer {settings.WHATSAPP_TOKEN}',
        'Content-Type': 'application/json'
    }
    
    try:
        # Format customer phone number
        phone = format_phone_number(order.customer.phone)
        
        if status_update:
            message_text = f"""
🔔 *Order Status Update*

📦 Order: *{order.order_number}*
📊 Status: *{order.get_status_display()}*
👤 Customer: {order.customer.name}

{_get_status_message(order.status)}

Thank you for choosing WatchStore!
            """.strip()
        else:
            items_text = "\n".join([
                f"• {item.quantity}x {item.product.brand} {item.product.name} - ${item.total_price:,.2f}"
                for item in order.items.all()
            ])
            
            message_text = f"""
🆕 *New Order Received!*

📦 Order: *{order.order_number}*
👤 Customer: {order.customer.name}
📞 Phone: {order.customer.phone}
📍 Address: {order.customer.address}, {order.customer.city}

🛍️ *Items Ordered:*
{items_text}

💰 *Total: ${order.total_amount:,.2f}*
💳 Payment: Cash on Delivery

📋 *Next Steps:*
• Prepare items for delivery
• Contact customer to confirm delivery time
• Update order status when shipped

Thank you for your business with WatchStore!
            """.strip()
        
        payload = {
            "messaging_product": "whatsapp",
            "to": phone,
            "type": "text",
            "text": {
                "body": message_text
            }
        }
        
        response = requests.post(url, json=payload, headers=headers, timeout=30)
        response.raise_for_status()
        
        response_data = response.json()
        logger.info(f"WhatsApp notification sent successfully for order {order.order_number}")
        
        return {
            'success': True,
            'message_id': response_data.get('messages', [{}])[0].get('id'),
            'phone': phone,
            'status_update': status_update
        }
        
    except requests.exceptions.Timeout:
        logger.error(f"WhatsApp API timeout for order {order.order_number}")
        return {
            'success': False,
            'error': 'WhatsApp API timeout',
            'fallback_sent': _send_email_fallback(order, status_update)
        }
    except requests.exceptions.RequestException as e:
        logger.error(f"WhatsApp API error for order {order.order_number}: {e}")
        return {
            'success': False,
            'error': f'WhatsApp API error: {str(e)}',
            'fallback_sent': _send_email_fallback(order, status_update)
        }
    except Exception as e:
        logger.error(f"Unexpected error sending WhatsApp for order {order.order_number}: {e}")
        return {
            'success': False,
            'error': f'Unexpected error: {str(e)}',
            'fallback_sent': False
        }

def _get_status_message(status: str) -> str:
    """Get appropriate message for order status"""
    status_messages = {
        'pending': '⏳ Your order is being processed and will be confirmed shortly.',
        'confirmed': '✅ Your order has been confirmed and is being prepared.',
        'processing': '📦 Your order is being carefully packaged.',
        'shipped': '🚚 Your order has been shipped and is on its way!',
        'delivered': '🎉 Your order has been delivered. Enjoy your new timepiece!',
        'cancelled': '❌ Your order has been cancelled. Please contact us for assistance.',
    }
    return status_messages.get(status, '📋 Your order status has been updated.')

def _send_email_fallback(order, status_update=False) -> bool:
    """Send email notification as fallback when WhatsApp fails"""
    if not order.customer.email:
        logger.warning(f"No email available for fallback notification for order {order.order_number}")
        return False
    
    try:
        if status_update:
            subject = f"Order Status Update - {order.order_number}"
            message = f"""
Dear {order.customer.name},

Your order {order.order_number} status has been updated to: {order.get_status_display()}

{_get_status_message(order.status)}

Best regards,
WatchStore Team
            """.strip()
        else:
            subject = f"Order Confirmation - {order.order_number}"
            items_text = "\n".join([
                f"- {item.quantity}x {item.product.brand} {item.product.name} - ${item.total_price:,.2f}"
                for item in order.items.all()
            ])
            
            message = f"""
Dear {order.customer.name},

Thank you for your order! Here are the details:

Order Number: {order.order_number}
Items:
{items_text}

Total: ${order.total_amount:,.2f}
Payment Method: Cash on Delivery

We will contact you shortly to arrange delivery.

Best regards,
WatchStore Team
            """.strip()
        
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.customer.email],
            fail_silently=False,
        )
        
        logger.info(f"Email fallback sent successfully for order {order.order_number}")
        return True
        
    except Exception as e:
        logger.error(f"Email fallback failed for order {order.order_number}: {e}")
        return False

def send_admin_whatsapp_notification(order, admin_phone: Optional[str] = None) -> Dict[str, Any]:
    """Send WhatsApp notification to admin/store owner about new orders"""
    
    if not settings.WHATSAPP_TOKEN or not settings.WHATSAPP_PHONE_NUMBER_ID:
        return {'success': False, 'error': 'WhatsApp credentials not configured'}
    
    # Use provided admin phone or default from settings
    admin_phone = admin_phone or getattr(settings, 'ADMIN_WHATSAPP_PHONE', None)
    if not admin_phone:
        return {'success': False, 'error': 'Admin phone number not configured'}
    
    url = f"https://graph.facebook.com/v18.0/{settings.WHATSAPP_PHONE_NUMBER_ID}/messages"
    headers = {
        'Authorization': f'Bearer {settings.WHATSAPP_TOKEN}',
        'Content-Type': 'application/json'
    }
    
    try:
        items_text = "\n".join([
            f"• {item.quantity}x {item.product.brand} {item.product.name} - ${item.total_price:,.2f}"
            for item in order.items.all()
        ])
        
        message_text = f"""
🚨 *NEW ORDER ALERT*

📦 Order: *{order.order_number}*
👤 Customer: {order.customer.name}
📞 Phone: {order.customer.phone}
📍 Address: {order.customer.address}, {order.customer.city}

🛍️ *Items:*
{items_text}

💰 *Total: ${order.total_amount:,.2f}*

⚡ *Action Required:*
• Confirm stock availability
• Contact customer within 2 hours
• Update order status

🔗 Admin Panel: /admin/orders/order/{order.id}/
        """.strip()
        
        payload = {
            "messaging_product": "whatsapp",
            "to": format_phone_number(admin_phone),
            "type": "text",
            "text": {"body": message_text}
        }
        
        response = requests.post(url, json=payload, headers=headers, timeout=30)
        response.raise_for_status()
        
        logger.info(f"Admin WhatsApp notification sent for order {order.order_number}")
        return {'success': True, 'message_id': response.json().get('messages', [{}])[0].get('id')}
        
    except Exception as e:
        logger.error(f"Failed to send admin WhatsApp notification for order {order.order_number}: {e}")
        return {'success': False, 'error': str(e)}
