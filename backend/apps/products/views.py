from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product, FAQ
from .serializers import ProductListSerializer, ProductDetailSerializer, FAQSerializer


@api_view(['GET'])
def product_list(request):
    products = Product.objects.filter(is_active=True)
    return Response(ProductListSerializer(products, many=True).data)


@api_view(['GET'])
def product_detail(request, slug):
    try:
        product = Product.objects.get(slug=slug, is_active=True)
    except Product.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)
    return Response(ProductDetailSerializer(product).data)


@api_view(['GET'])
def site_faqs(request):
    """FAQs not tied to a specific product (site-wide)."""
    faqs = FAQ.objects.filter(product__isnull=True, is_active=True)
    return Response(FAQSerializer(faqs, many=True).data)
