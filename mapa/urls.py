from django.urls import path
from .views import mapa_view, puntoCreateView, puntoUpdateView, puntoDeleteView

urlpatterns = [
    path('', mapa_view, name='mapa'),
    path('crear/', puntoCreateView.as_view(), name='crear_punto'),
    path('editar/<int:pk>/', puntoUpdateView.as_view(), name='editar_punto'),
    path('eliminar/<int:pk>/', puntoDeleteView.as_view(), name='eliminar_punto'),
]
