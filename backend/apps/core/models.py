from django.db import models


class SiteSettings(models.Model):
    """Singleton-style model for site-wide contact/brand metadata."""
    brand_name     = models.CharField(max_length=120, default='AROVYRA WELLNESS')
    tagline        = models.CharField(max_length=200, default='When Confidence Matters')
    phone          = models.CharField(max_length=30)
    whatsapp_number = models.CharField(max_length=30, help_text='E.164 format without +, e.g. 919326163926')
    whatsapp_message = models.TextField(default='Hello! I am interested in GOLDVYRA Wellness Bites. Please share more details.')
    email          = models.EmailField()
    website        = models.CharField(max_length=120)
    address        = models.TextField(blank=True)
    footer_tagline = models.CharField(max_length=300, blank=True)

    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return self.brand_name

    def save(self, *args, **kwargs):
        # Enforce singleton: only one settings record allowed
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1, defaults={
            'phone': '+91 93261 63926',
            'whatsapp_number': '919326163926',
            'email': 'arovyrawellness@gmail.com',
            'website': 'arovyrawellness.com',
        })
        return obj


class LegalPage(models.Model):
    PAGE_CHOICES = [
        ('privacy',    'Privacy Policy'),
        ('terms',      'Terms of Use'),
        ('disclaimer', 'Disclaimer'),
    ]
    slug        = models.CharField(max_length=20, choices=PAGE_CHOICES, unique=True)
    title       = models.CharField(max_length=120)
    body        = models.TextField(help_text='Supports plain text. Use double newline for paragraph breaks.')
    last_updated = models.DateField()

    class Meta:
        verbose_name = 'Legal Page'

    def __str__(self):
        return self.title
