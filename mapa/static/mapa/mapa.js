//Con esta parte voy a cargar los puntos desde el template

document.addEventListener('DOMContentLoaded', () => {
const puntosData = document.getElementById('puntos-data')?.textContent || '[]';
const categoriasData = document.getElementById('categorias-data')?.textContent || '[]';

let puntos = [];
let categorias = [];

try {
    puntos = JSON.parse(puntosData);
    categorias = JSON.parse(categoriasData);
} catch (error) {
    console.error('Error al parsear los datos de puntos:', error);
    puntos = [];
}

console.log('Puntos cargados:', puntos);
console.log('Categorías cargadas:', categorias);

const select = document.getElementById('categoriaSelect');
categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.text = cat.charAt(0).toUpperCase() + cat.slice(1);
        select.add(option);
});


//Con esto inicio y creo el mapa con las coordenas de la Ciudad 
let map = L.map('map').setView([19.4326, -99.1332], 11);

//Estas son las varibles limites 1. latitud_suroeste, longitud_suroeste 2.latitud_noroeste, longitud_noroeste es decir coordenadas limites de la CDMX
const cdmxBounds = [ 
    [19.04823666, -99.3649242],
    [19.59275728, -98.940302815]
 ];

//Esto es para se ajuste la vista del mapa y se vea toda la ciudad
map.fitBounds(cdmxBounds);

//Aqui estoy creando capas con la ayuda de openstreetmap 
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

//Lo que sigue es para los marcadores ya estoy explotando ayudaaaaaaaaaaaaaaaaa jajaja

//Asignacion de emoji por categoria 
function getEmoji(categoria){ 
    const cat = categoria.toLowerCase();
    switch (cat){
        case 'museos': return '🕍';
        case 'parque': return '🌳';
        case 'parque de diversiones': return '🎡';
        case 'lugares nocturnos': return  '🪩';
        case 'restaurantes': return '🍽️';
        case 'pet-friendly': return '🐾';
        case 'acuario': return '🐠';
        case 'monumento': return '⭐';
        default: return '📍'; 
   }
}

//Creacion de icono 
function createEmojiIcon(emoji) {
    return L.divIcon({
        className: 'emoji-marker', 
        html: `<div style="font-size: 24px;">${emoji}</div>`, 
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });
}


//marcadores ajustados a los limites del mapa 
let markers = [];
let puntosBounds = []; 

puntos.forEach(punto => {
    if(punto.latitud != null && punto.longitud != null) {
        // Asegurarse que la longitud sea negativa
        const lat = parseFloat(punto.latitud);
        const lng = -Math.abs(parseFloat(punto.longitud));

        const emoji = getEmoji(punto.tipo); 

        let marker = L.marker([lat, lng], {
            icon: createEmojiIcon(emoji)
        }).addTo(map); 

        let popupContent = (punto.tipo === 'especial') ?
            `<div class="popup-personalizado">
                <h3>${emoji} ${punto.nombre}</h3>
                <p>${punto.descripcion}</p>
                <a href="/editar/${punto.id}/">Editar</a> |
                <a href="/eliminar/${punto.id}/">Eliminar</a>
            </div>` :
            `<b>${emoji} ${punto.nombre}</b><br>
             ${punto.descripcion}<br>
             <a href="/editar/${punto.id}/">Editar</a> |
             <a href="/eliminar/${punto.id}/">Eliminar</a>`;

        marker.bindPopup(popupContent);
        marker.tipo = punto.tipo;
        marker.addTo(map); 

        markers.push(marker);
        puntosBounds.push([lat, lng]);
    }
});

// Esto es para que se vean todos los puntos en el mapa 
if (puntosBounds.length > 0) {
    map.fitBounds(puntosBounds);
} else {
    map.fitBounds(cdmxBounds);
}

select.addEventListener('change', () => {
        const selected = select.value;
        markers.forEach(marker => {
            if (selected === "all" || marker.tipo === selected) {
                if (!map.hasLayer(marker)) marker.addTo(map);
            } else {
                if (map.hasLayer(marker)) map.removeLayer(marker);
   }
        });
    });
});
