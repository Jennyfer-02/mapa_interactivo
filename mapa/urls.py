from django.urls import path
from . views import MapaListView, puntoCreateView, puntoUpdateView, puntoDelateView

urlpatterns = [
    path('', MapaListView.as_view(), name ='mapa'),
    path('', puntoCreateView.as_view(), name = 'lugar nuevo'),
    path('', puntoUpdateView.as_view(), name = 'editar lugar'),
    path('', puntoDelateView.as_view(), name = 'eliminar lugar'),
]
