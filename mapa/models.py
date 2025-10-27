from django.db import models

# Create your models here.

class punto(models.Model) : 
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    latitud = models.FloatField()
    longitud = models.FloatField()

def __str__(self): 
    return f"{self.nombre} - {self.descripcion}" 