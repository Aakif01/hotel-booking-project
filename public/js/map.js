let coordinates = listingData.geometry.coordinates;
var map = L.map('map').setView([coordinates[1], coordinates[0]], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 13,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">Wanderlust</a>'
}).addTo(map);

L.marker([coordinates[1], coordinates[0]]).addTo(map)
    .bindPopup(`<h3>${listingData.location}</h3><p>Exact location provided after booking</p>`)

    
