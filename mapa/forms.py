from django import forms 
from .models import punto 

class puntoForm(forms.ModelForm): 
    class Meta: 
        model = punto 
        fields = ['nombre', 'descripcion', 'latitud', 'longitud', 'tipo' ]