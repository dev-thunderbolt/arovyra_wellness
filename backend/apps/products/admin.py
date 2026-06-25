from django.contrib import admin
from .models import Product, Ingredient, FAQ


class IngredientInline(admin.TabularInline):
    model = Ingredient
    extra = 0
    fields = ['sort_order', 'name', 'latin_name', 'roman_numeral', 'glyph', 'description']
    ordering = ['sort_order']


class FAQInline(admin.TabularInline):
    model = FAQ
    extra = 0
    fields = ['sort_order', 'question', 'answer', 'is_active']
    ordering = ['sort_order']


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display  = ['name', 'slug', 'format', 'pack_size', 'is_active', 'is_purchasable', 'sort_order']
    list_editable = ['is_active', 'is_purchasable', 'sort_order']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [IngredientInline, FAQInline]
    fieldsets = [
        ('Identity',    {'fields': ['name', 'slug', 'tagline', 'description']}),
        ('Specs',       {'fields': ['format', 'pack_size', 'weight_per_unit', 'usage_instruction']}),
        ('Visibility',  {'fields': ['is_active', 'is_purchasable', 'sort_order']}),
    ]


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display  = ['question', 'product', 'sort_order', 'is_active']
    list_editable = ['sort_order', 'is_active']
    list_filter   = ['product', 'is_active']
    search_fields = ['question', 'answer']
    ordering      = ['product', 'sort_order']
