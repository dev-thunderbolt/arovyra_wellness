from django.db import models


class Product(models.Model):
    name        = models.CharField(max_length=120)
    slug        = models.SlugField(unique=True)
    tagline     = models.CharField(max_length=200, blank=True)
    description = models.TextField()
    format      = models.CharField(max_length=120, default='Chocolate Wellness Bite')
    pack_size   = models.CharField(max_length=80,  default='10 Bites per Box')
    weight_per_unit = models.CharField(max_length=80, default='Approx. 5–6 grams')
    usage_instruction = models.CharField(max_length=200, default='One bite daily')
    is_active   = models.BooleanField(default=True)
    is_purchasable = models.BooleanField(default=False, help_text='Enable when ecommerce is live')
    sort_order  = models.PositiveSmallIntegerField(default=0)
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name


class Ingredient(models.Model):
    product     = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='ingredients')
    name        = models.CharField(max_length=120)
    latin_name  = models.CharField(max_length=200, blank=True)
    description = models.TextField()
    roman_numeral = models.CharField(max_length=10, blank=True, help_text='Display numeral e.g. I, II, III, IV')
    glyph       = models.CharField(max_length=5, blank=True, help_text='Decorative symbol e.g. ❋ ✦')
    sort_order  = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['sort_order']

    def __str__(self):
        return f'{self.name} ({self.product.name})'


class FAQ(models.Model):
    product     = models.ForeignKey(
        Product, on_delete=models.SET_NULL,
        null=True, blank=True, related_name='faqs',
        help_text='Leave blank for site-wide FAQs'
    )
    question    = models.CharField(max_length=300)
    answer      = models.TextField()
    sort_order  = models.PositiveSmallIntegerField(default=0)
    is_active   = models.BooleanField(default=True)

    class Meta:
        ordering = ['sort_order']
        verbose_name = 'FAQ'
        verbose_name_plural = 'FAQs'

    def __str__(self):
        return self.question[:80]
