from django.urls import path
from . import views

urlpatterns = [
    path('',              views.product_list),
    path('faqs/',         views.site_faqs),
    path('<slug:slug>/',  views.product_detail),
]
