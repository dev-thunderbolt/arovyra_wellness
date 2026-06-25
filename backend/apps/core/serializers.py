from rest_framework import serializers
from .models import SiteSettings, LegalPage


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            'brand_name', 'tagline', 'phone',
            'whatsapp_number', 'whatsapp_message',
            'email', 'website', 'address', 'footer_tagline',
        ]


class LegalPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = LegalPage
        fields = ['slug', 'title', 'body', 'last_updated']
