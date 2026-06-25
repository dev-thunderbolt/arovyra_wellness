from django.contrib.auth import authenticate
from django.db.models import Count, Q
from django.utils import timezone
from datetime import timedelta

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token

from apps.leads.models import Lead
from apps.leads.serializers import LeadSerializer
from apps.products.models import Product, Ingredient, FAQ
from apps.products.serializers import ProductDetailSerializer, IngredientSerializer, FAQSerializer
from apps.core.models import SiteSettings, LegalPage
from apps.core.serializers import SiteSettingsSerializer, LegalPageSerializer


# ── Auth ──────────────────────────────────────────────────────────────────────

@api_view(['POST'])
def admin_login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    if not user or not user.is_staff:
        return Response({'detail': 'Invalid credentials or not an admin.'}, status=status.HTTP_401_UNAUTHORIZED)
    token, _ = Token.objects.get_or_create(user=user)
    return Response({
        'token': token.key,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_logout(request):
    request.user.auth_token.delete()
    return Response({'detail': 'Logged out.'})


@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_me(request):
    return Response({
        'username': request.user.username,
        'email': request.user.email,
        'first_name': request.user.first_name,
    })


# ── Dashboard ─────────────────────────────────────────────────────────────────

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def dashboard_stats(request):
    now = timezone.now()
    last_30 = now - timedelta(days=30)
    last_7  = now - timedelta(days=7)

    leads = Lead.objects.all()
    total       = leads.count()
    new_count   = leads.filter(status='new').count()
    this_week   = leads.filter(created_at__gte=last_7).count()
    this_month  = leads.filter(created_at__gte=last_30).count()

    by_status = {
        s: leads.filter(status=s).count()
        for s, _ in Lead.STATUS_CHOICES
    }
    by_source = list(
        leads.values('source').annotate(count=Count('id')).order_by('-count')[:5]
    )
    recent = LeadSerializer(leads[:5], many=True).data

    return Response({
        'leads': {
            'total': total,
            'new': new_count,
            'this_week': this_week,
            'this_month': this_month,
            'by_status': by_status,
            'by_source': by_source,
        },
        'products': {
            'total': Product.objects.count(),
            'active': Product.objects.filter(is_active=True).count(),
        },
        'recent_leads': recent,
    })


# ── Leads ─────────────────────────────────────────────────────────────────────

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def lead_list(request):
    qs = Lead.objects.all()
    search = request.query_params.get('search', '').strip()
    status_filter = request.query_params.get('status', '').strip()
    if search:
        qs = qs.filter(Q(name__icontains=search) | Q(email__icontains=search) | Q(phone__icontains=search))
    if status_filter:
        qs = qs.filter(status=status_filter)
    return Response(LeadSerializer(qs, many=True).data)


@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def lead_detail(request, pk):
    try:
        lead = Lead.objects.get(pk=pk)
    except Lead.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)

    if request.method == 'GET':
        return Response(LeadSerializer(lead).data)

    if request.method == 'PATCH':
        serializer = LeadSerializer(lead, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    if request.method == 'DELETE':
        lead.delete()
        return Response(status=204)


# ── Products ──────────────────────────────────────────────────────────────────

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def product_list_admin(request):
    if request.method == 'GET':
        products = Product.objects.all()
        return Response(ProductDetailSerializer(products, many=True).data)

    serializer = ProductDetailSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def product_detail_admin(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)

    if request.method == 'GET':
        return Response(ProductDetailSerializer(product).data)

    if request.method in ('PUT', 'PATCH'):
        partial = request.method == 'PATCH'
        # Handle nested ingredients / faqs separately
        data = {k: v for k, v in request.data.items() if k not in ('ingredients', 'faqs')}
        serializer = ProductDetailSerializer(product, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()

            # Replace ingredients if provided
            if 'ingredients' in request.data:
                product.ingredients.all().delete()
                for ing in request.data['ingredients']:
                    ing['product'] = product.pk
                    s = IngredientSerializer(data=ing)
                    if s.is_valid():
                        Ingredient.objects.create(product=product, **{k: v for k, v in ing.items() if k != 'product'})

            # Replace FAQs if provided
            if 'faqs' in request.data:
                product.faqs.all().delete()
                for faq in request.data['faqs']:
                    FAQ.objects.create(product=product, question=faq.get('question',''), answer=faq.get('answer',''), sort_order=faq.get('sort_order',0))

            return Response(ProductDetailSerializer(product).data)
        return Response(serializer.errors, status=400)

    product.delete()
    return Response(status=204)


# ── Site Settings ─────────────────────────────────────────────────────────────

@api_view(['GET', 'PUT', 'PATCH'])
@permission_classes([IsAuthenticated, IsAdminUser])
def site_settings_admin(request):
    settings = SiteSettings.load()
    if request.method == 'GET':
        return Response(SiteSettingsSerializer(settings).data)
    serializer = SiteSettingsSerializer(settings, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


# ── Legal Pages ───────────────────────────────────────────────────────────────

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def legal_list_admin(request):
    pages = LegalPage.objects.all()
    return Response(LegalPageSerializer(pages, many=True).data)


@api_view(['GET', 'PUT', 'PATCH', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def legal_detail_admin(request, slug):
    try:
        page = LegalPage.objects.get(slug=slug)
        created = False
    except LegalPage.DoesNotExist:
        page = None
        created = True

    if request.method == 'GET':
        if page is None:
            return Response({'detail': 'Not found.'}, status=404)
        return Response(LegalPageSerializer(page).data)

    serializer = LegalPageSerializer(page, data=request.data, partial=True) if page else LegalPageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201 if created else 200)
    return Response(serializer.errors, status=400)
