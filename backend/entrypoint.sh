#!/bin/bash

# Wait for database to be ready
echo "Waiting for database..."
while ! nc -z db 5432; do
  sleep 0.1
done
echo "Database started"

# Run migrations
echo "Running database migrations..."
python manage.py makemigrations
python manage.py migrate

# Create superuser if it doesn't exist
echo "Creating superuser..."
python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@watchstore.com', 'admin123')
    print('Superuser created successfully')
else:
    print('Superuser already exists')
"

# Collect static files
echo "Collecting static files..."
python manage.py collectstatic --noinput

# Load sample data
echo "Loading sample data..."
python manage.py shell -c "
from products.models import Category, Product
from decimal import Decimal

# Create categories if they don't exist
luxury_cat, created = Category.objects.get_or_create(
    name='Luxury Watches',
    defaults={'description': 'Premium luxury timepieces'}
)

sport_cat, created = Category.objects.get_or_create(
    name='Sport Watches', 
    defaults={'description': 'Athletic and outdoor watches'}
)

# Create sample products if they don't exist
if not Product.objects.exists():
    Product.objects.create(
        name='Rolex Submariner',
        description='Iconic diving watch with exceptional water resistance',
        price=Decimal('8500.00'),
        category=luxury_cat,
        brand='Rolex',
        case_material='Stainless Steel',
        movement_type='Automatic',
        water_resistance='300m',
        case_diameter='40mm',
        stock_quantity=5,
        is_featured=True
    )
    
    Product.objects.create(
        name='Omega Speedmaster',
        description='The legendary moonwatch worn by astronauts',
        price=Decimal('5200.00'),
        category=sport_cat,
        brand='Omega',
        case_material='Stainless Steel',
        movement_type='Manual',
        water_resistance='50m',
        case_diameter='42mm',
        stock_quantity=8,
        is_featured=True
    )
    
    print('Sample products created successfully')
else:
    print('Products already exist')
"

exec "$@"
