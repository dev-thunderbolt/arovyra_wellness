from rest_framework import serializers
from .models import Product, Ingredient, FAQ


class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = ['id', 'name', 'latin_name', 'description', 'roman_numeral', 'glyph', 'sort_order']


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ['id', 'question', 'answer', 'sort_order']


class ProductListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'tagline', 'format', 'pack_size', 'is_active', 'is_purchasable']


class ProductDetailSerializer(serializers.ModelSerializer):
    ingredients = IngredientSerializer(many=True, read_only=True)
    faqs        = FAQSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'tagline', 'description',
            'format', 'pack_size', 'weight_per_unit', 'usage_instruction',
            'is_active', 'is_purchasable',
            'ingredients', 'faqs',
        ]
