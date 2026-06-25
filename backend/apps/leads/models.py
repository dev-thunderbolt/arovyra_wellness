from django.db import models


class Lead(models.Model):
    STATUS_CHOICES = [
        ('new',        'New'),
        ('contacted',  'Contacted'),
        ('qualified',  'Qualified'),
        ('closed',     'Closed'),
    ]

    name       = models.CharField(max_length=120)
    email      = models.EmailField()
    phone      = models.CharField(max_length=30, blank=True)
    message    = models.TextField(blank=True)
    source     = models.CharField(max_length=80, blank=True)
    status     = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    notes      = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} <{self.email}>'
