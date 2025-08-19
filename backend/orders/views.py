from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.shortcuts import get_object_or_404
from .models import Order, Customer
from .serializers import OrderSerializer, OrderListSerializer, CustomerSerializer
from .utils import send_whatsapp_notification, send_admin_whatsapp_notification
import logging

logger = logging.getLogger(__name__)

class OrderCreateView(generics.CreateAPIView):
    """API view to create a new order"""
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        
        notification_results = {}
        
        # Send customer notification
        try:
            customer_result = send_whatsapp_notification(order)
            notification_results['customer_notification'] = customer_result
            
            if not customer_result['success']:
                logger.warning(f"Customer WhatsApp notification failed for order {order.order_number}: {customer_result.get('error')}")
        except Exception as e:
            logger.error(f"Error sending customer WhatsApp notification for order {order.order_number}: {e}")
            notification_results['customer_notification'] = {'success': False, 'error': str(e)}
        
        # Send admin notification
        try:
            admin_result = send_admin_whatsapp_notification(order)
            notification_results['admin_notification'] = admin_result
            
            if not admin_result['success']:
                logger.warning(f"Admin WhatsApp notification failed for order {order.order_number}: {admin_result.get('error')}")
        except Exception as e:
            logger.error(f"Error sending admin WhatsApp notification for order {order.order_number}: {e}")
            notification_results['admin_notification'] = {'success': False, 'error': str(e)}
        
        # Include notification results in response
        response_data = serializer.data
        response_data['notifications'] = notification_results
        
        headers = self.get_success_headers(serializer.data)
        return Response(response_data, status=status.HTTP_201_CREATED, headers=headers)

class OrderDetailView(generics.RetrieveAPIView):
    """API view to get order details"""
    queryset = Order.objects.select_related('customer').prefetch_related('items__product')
    serializer_class = OrderSerializer
    lookup_field = 'order_number'

class OrderListView(generics.ListAPIView):
    """API view to list all orders (for admin)"""
    queryset = Order.objects.select_related('customer').prefetch_related('items')
    serializer_class = OrderListSerializer
    ordering = ['-created_at']

@api_view(['PATCH'])
def update_order_status(request, order_number):
    """API endpoint to update order status"""
    order = get_object_or_404(Order, order_number=order_number)
    
    new_status = request.data.get('status')
    if new_status not in dict(Order.STATUS_CHOICES):
        return Response(
            {'error': 'Invalid status'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    old_status = order.status
    order.status = new_status
    order.save()
    
    notification_result = {}
    
    # Send WhatsApp notification for status update
    try:
        result = send_whatsapp_notification(order, status_update=True)
        notification_result = result
        
        if not result['success']:
            logger.warning(f"Status update WhatsApp notification failed for order {order.order_number}: {result.get('error')}")
    except Exception as e:
        logger.error(f"Error sending status update WhatsApp notification for order {order.order_number}: {e}")
        notification_result = {'success': False, 'error': str(e)}
    
    serializer = OrderSerializer(order)
    response_data = serializer.data
    response_data['status_change'] = {
        'from': old_status,
        'to': new_status
    }
    response_data['notification'] = notification_result
    
    return Response(response_data)

@api_view(['POST'])
def resend_notification(request, order_number):
    """API endpoint to resend WhatsApp notification for an order"""
    order = get_object_or_404(Order, order_number=order_number)
    
    notification_type = request.data.get('type', 'customer')  # 'customer' or 'admin'
    
    try:
        if notification_type == 'admin':
            result = send_admin_whatsapp_notification(order)
        else:
            result = send_whatsapp_notification(order)
        
        return Response({
            'success': result['success'],
            'message': 'Notification sent successfully' if result['success'] else 'Notification failed',
            'details': result
        })
        
    except Exception as e:
        logger.error(f"Error resending notification for order {order.order_number}: {e}")
        return Response({
            'success': False,
            'message': 'Error sending notification',
            'error': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class CustomerListView(generics.ListAPIView):
    """API view to list all customers"""
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    ordering = ['-created_at']
