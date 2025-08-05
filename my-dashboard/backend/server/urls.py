from django.urls import path
from . import views

urlpatterns =  [
    path('prices', views.brent_prices),
    path('events', views.events_data),
    path('correlation', views.correlation_data)
]