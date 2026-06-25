from django.contrib import admin
from .models import SiteSettings, LegalPage


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = [
        ('Brand', {'fields': ['brand_name', 'tagline', 'footer_tagline']}),
        ('Contact', {'fields': ['phone', 'whatsapp_number', 'whatsapp_message', 'email', 'website', 'address']}),
    ]

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(LegalPage)
class LegalPageAdmin(admin.ModelAdmin):
    list_display = ['title', 'slug', 'last_updated']
    list_display_links = ['title']
