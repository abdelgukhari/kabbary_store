from django.urls import path
from .views import (
    OrderCreateView, OrderDetailView, OrderListView, 
    CustomerListView, update_order_status, resend_notification
)

urlpatterns = [
    path('', OrderListView.as_view(), name='order-list'),
    path('create/', OrderCreateView.as_view(), name='order-create'),
    path('<str:order_number>/', OrderDetailView.as_view(), name='order-detail'),
    path('<str:order_number>/status/', update_order_status, name='update-order-status'),
    path('<str:order_number>/resend-notification/', resend_notification, name='resend-notification'),
    path('customers/', CustomerListView.as_view(), name='customer-list'),
]
