from django.contrib import admin
from .models import Category, Product, ProductImage, Brand
@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']
    ordering = ['name']

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']
    ordering = ['name']

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'category', 'price', 'stock_quantity', 'is_active', 'created_at']
    list_filter = ['category', 'brand', 'is_active', 'is_featured', 'created_at']
    search_fields = ['name', 'brand__name', 'model', 'category__name']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductImageInline]
    autocomplete_fields = ['brand', 'category']
    ordering = ['name']

    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'slug', 'description', 'category', 'brand', 'model')
        }),
        ('Pricing & Inventory', {
            'fields': ('price', 'stock_quantity', 'is_active', 'is_featured')
        }),
        ('Watch Specifications', {
            'fields': ('case_material', 'strap_material', 'movement_type', 'water_resistance', 'case_diameter')
        }),
        ('SEO', {
            'fields': ('meta_description',),
            'classes': ('collapse',)
        })
    )

@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ['product', 'is_primary', 'order']
    list_filter = ['is_primary']
    autocomplete_fields = ['product']
