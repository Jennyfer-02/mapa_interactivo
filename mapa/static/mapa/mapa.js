let map = L.map('map').setView([19.4326, -99.1332], 11);

//Estas son las varibles limites 1. latitud_suroeste, longitud_suroeste 2.latitud_noroeste, longitud_noroeste
var bounds = [ 
    [19.1901, -99.3640],
    [19.5928, -98.9400]
 ];

//Esto es para se ajuste la vista del mapa y se vea toda la ciudad
map.fitBounds(bounds);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

puntos.forEach(punto => {
    L.marker([punto.latitud, punto.longitud])
        .addTo(map)
        .bindPopup(`
            <b>${punto.nombre}</b>
            <br>${punto.descripcion}<br>
            <a href="/editar/${punto.id}/">Editar</a> 
            <a href="/eliminar/${punto.id}/">Eliminar</a>
        `);
});