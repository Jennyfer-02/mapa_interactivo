from django.shortcuts import render
from django.views.generic import ListView, CreateView, UpdateView, DetailView
from .models import punto 
from .forms import puntoForm 
from django.urls import reverse_lazy 


# Create your views here.

def mapa_view(request): 
    return render(request, 'mapa/index.html')

#lista y carga mapa 
class MapaListView(ListView): 
    model = punto 
    nombre_template = 'index.html'
    context_object_name = 'lugares'

#Crear 
class puntoCreateView(CreateView): 
    model = punto 
    form_class = puntoForm
    nombre_template = 'punto.html'
    success_url = reverse_lazy('mapa')

#Editar 
class puntoUpdateView(UpdateView): 
    model = punto 
    form_class = puntoForm
    nombre_template = 'punto.html'
    success_url = reverse_lazy('mapa')

#Eliminar 
class puntoDelateView(DetailView): 
    model = punto 
    nombre_template = 'punto.html'
    success_url = reverse_lazy('mapa')