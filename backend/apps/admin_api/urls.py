from django.urls import path
from . import views

urlpatterns = [
    # Auth
    path('auth/login/',   views.admin_login),
    path('auth/logout/',  views.admin_logout),
    path('auth/me/',      views.admin_me),

    # Dashboard
    path('dashboard/',    views.dashboard_stats),

    # Leads
    path('leads/',          views.lead_list),
    path('leads/<int:pk>/', views.lead_detail),

    # Products
    path('products/',          views.product_list_admin),
    path('products/<int:pk>/', views.product_detail_admin),

    # Site Settings
    path('settings/',     views.site_settings_admin),

    # Legal Pages
    path('legal/',              views.legal_list_admin),
    path('legal/<str:slug>/',   views.legal_detail_admin),
]
