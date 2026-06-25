from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import SiteSettings, LegalPage
from .serializers import SiteSettingsSerializer, LegalPageSerializer


@api_view(['GET'])
def site_settings(request):
    settings = SiteSettings.load()
    return Response(SiteSettingsSerializer(settings).data)


@api_view(['GET'])
def legal_page(request, slug):
    try:
        page = LegalPage.objects.get(slug=slug)
    except LegalPage.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)
    return Response(LegalPageSerializer(page).data)
