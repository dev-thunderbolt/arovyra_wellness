from django.urls import path
from . import views

urlpatterns = [
    path('settings/',        views.site_settings),
    path('legal/<str:slug>/', views.legal_page),
]
