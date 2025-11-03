from django.shortcuts import render
from django.urls import reverse_lazy
from django.views.generic.edit import CreateView, UpdateView, DeleteView
from .models import punto
from .forms import puntoForm
import json


# Create your views here.

def mapa_view(request): 
    puntos = punto.objects.all()
    puntos_json = json.dumps([
        {
            "id": p.id, 
            "nombre": p.nombre, 
            "descripcion": p.descripcion, 
            "latitud" : p.latitud, 
            "longitud" : p.longitud,
            "tipo" : getattr(p, "tipo", "")
        } for p in puntos ])
    
    categorias = list(punto.objects.values_list('tipo', flat=True).distinct())

    return render(request, 'mapa/index.html', {
        'puntos_json': puntos_json,
        'categorias': json.dumps(categorias)
    })

'''
lista y carga mapa 
class MapaListView(ListView): 
    model = punto 
    template_name = 'mapa/index.html'
    context_object_name = 'lugares'
'''

#Crear s
class puntoCreateView(CreateView): 
    model = punto 
    form_class = puntoForm
    template_name = 'mapa/punto.html'
    success_url = reverse_lazy('mapa')

#Editar 
class puntoUpdateView(UpdateView): 
    model = punto 
    form_class = puntoForm
    template_name = 'mapa/punto.html'
    success_url = reverse_lazy('mapa')

#Eliminar 
class puntoDeleteView(DeleteView): 
    model = punto 
    template_name = 'mapa/delete.html'
    success_url = reverse_lazy('mapa')

