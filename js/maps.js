// Google Maps Integration

let map;
let marker;
let infoWindow;
let panorama;

// Showroom location
const showroomLocation = {
    lat: 41.0082,
    lng: 28.9784,
    address: 'Atölye Mahallesi Zanaat Sokak No:15, İstanbul/Türkiye',
    phone: '+90 555 123 45 67',
    email: 'info@ustamarangoz.com',
    hours: 'Pazartesi - Cumartesi: 08:00 - 18:00<br>Pazar: Kapalı'
};

// Service areas
const serviceAreas = [
    { name: 'İstanbul', lat: 41.0082, lng: 28.9784, radius: 50 },
    { name: 'Ankara', lat: 39.9334, lng: 32.8597, radius: 100 },
    { name: 'İzmir', lat: 38.4237, lng: 27.1428, radius: 80 },
    { name: 'Bursa', lat: 40.1885, lng: 29.0610, radius: 60 },
    { name: 'Kocaeli', lat: 40.8533, lng: 29.8815, radius: 40 }
];

// Initialize map when page loads
window.initMap = function() {
    if (document.getElementById('google-map')) {
        initializeMap();
        setupMapControls();
        addServiceAreas();
    }
};

function initializeMap() {
    const mapElement = document.getElementById('google-map');
    if (!mapElement) return;
    
    // Create map
    map = new google.maps.Map(mapElement, {
        center: showroomLocation,
        zoom: 15,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            },
            {
                featureType: 'transit.station',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ],
        gestureHandling: 'cooperative',
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: true,
        streetViewControl: false,
        rotateControl: true,
        fullscreenControl: true
    });
    
    // Add marker for showroom
    addShowroomMarker();
    
    // Add info window
    createInfoWindow();
    
    // Initialize Street View
    initializeStreetView();
}

function addShowroomMarker() {
    const icon = {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#8B6F47">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
        `),
        scaledSize: new google.maps.Size(40, 40),
        anchor: new google.maps.Point(20, 40)
    };
    
    marker = new google.maps.Marker({
        position: showroomLocation,
        map: map,
        title: 'Usta Marangoz Showroom',
        icon: icon,
        animation: google.maps.Animation.DROP
    });
    
    // Add click listener
    marker.addListener('click', () => {
        if (infoWindow) {
            infoWindow.open(map, marker);
        }
    });
}

function createInfoWindow() {
    const content = `
        <div class="map-info-window">
            <h3>Usta Marangoz Showroom</h3>
            <p><strong>Adres:</strong><br>${showroomLocation.address}</p>
            <p><strong>Çalışma Saatleri:</strong><br>${showroomLocation.hours}</p>
            <p><strong>İletişim:</strong><br>
                📞 ${showroomLocation.phone}<br>
                ✉️ ${showroomLocation.email}</p>
            <div class="map-info-actions">
                <button class="btn btn-primary btn-sm" onclick="getDirections()">
                    <i class="fas fa-directions"></i> Yol Tarifi
                </button>
                <button class="btn btn-secondary btn-sm" onclick="callShowroom()">
                    <i class="fas fa-phone"></i> Ara
                </button>
            </div>
        </div>
    `;
    
    infoWindow = new google.maps.InfoWindow({
        content: content,
        maxWidth: 300
    });
}

function initializeStreetView() {
    panorama = new google.maps.StreetViewPanorama(
        document.getElementById('street-view-container') || document.createElement('div'),
        {
            position: showroomLocation,
            pov: {
                heading: 34,
                pitch: 10
            },
            zoom: 1,
            addressControl: false,
            linksControl: false,
            panControl: false,
            enableCloseButton: true
        }
    );
    
    // Link Street View to map
    map.setStreetView(panorama);
}

function setupMapControls() {
    // Directions button
    document.getElementById('directions-btn').addEventListener('click', getDirections);
    
    // Street View button
    document.getElementById('street-view-btn').addEventListener('click', openStreetView);
    
    // Add search box
    addSearchBox();
    
    // Add geolocation button
    addGeolocationButton();
}

function addSearchBox() {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Adres ara...';
    input.className = 'map-search-input';
    
    const searchBox = new google.maps.places.SearchBox(input);
    
    // Bias search results towards current map bounds
    map.addListener('bounds_changed', () => {
        searchBox.setBounds(map.getBounds());
    });
    
    // Listen for place selection
    searchBox.addListener('places_changed', () => {
        const places = searchBox.getPlaces();
        
        if (places.length === 0) return;
        
        const place = places[0];
        if (!place.geometry) {
            console.log('Place has no geometry');
            return;
        }
        
        // Center map on selected place
        if (place.geometry.viewport) {
            map.fitBounds(place.geometry.viewport);
        } else {
            map.setCenter(place.geometry.location);
            map.setZoom(17);
        }
        
        // Add marker for searched place
        addSearchMarker(place);
    });
    
    // Add to map controls
    map.controls[google.maps.ControlPosition.TOP_LEFT].push(input);
}

function addSearchMarker(place) {
    const marker = new google.maps.Marker({
        map: map,
        position: place.geometry.location,
        title: place.name,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#D4AF37">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
            `),
            scaledSize: new google.maps.Size(30, 30),
            anchor: new google.maps.Point(15, 30)
        }
    });
    
    // Add info window
    const infoWindow = new google.maps.InfoWindow({
        content: `<div><strong>${place.name}</strong><br>${place.formatted_address}</div>`
    });
    
    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });
}

function addGeolocationButton() {
    const controlDiv = document.createElement('div');
    controlDiv.className = 'map-control-btn';
    controlDiv.innerHTML = '<i class="fas fa-location-arrow"></i>';
    controlDiv.title = 'Konumumu Bul';
    
    controlDiv.addEventListener('click', () => {
        getCurrentLocation();
    });
    
    map.controls[google.maps.ControlPosition.RIGHT_BOTTOM].push(controlDiv);
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                // Add marker for user location
                const userMarker = new google.maps.Marker({
                    position: userLocation,
                    map: map,
                    title: 'Konumunuz',
                    icon: {
                        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4285F4">
                                <circle cx="12" cy="12" r="8" fill="#4285F4" opacity="0.3"/>
                                <circle cx="12" cy="12" r="4" fill="#4285F4"/>
                            </svg>
                        `),
                        scaledSize: new google.maps.Size(30, 30),
                        anchor: new google.maps.Point(15, 15)
                    }
                });
                
                // Center map on user location
                map.setCenter(userLocation);
                map.setZoom(15);
                
                // Draw route to showroom
                drawRoute(userLocation, showroomLocation);
                
                showNotification('Konumunuz bulundu!', 'success');
            },
            (error) => {
                console.error('Geolocation error:', error);
                showNotification('Konumunuz alınamadı', 'error');
            }
        );
    } else {
        showNotification('Tarayıcınız konum özelliğini desteklemiyor', 'error');
    }
}

function addServiceAreas() {
    serviceAreas.forEach(area => {
        // Add circle for service area
        const serviceCircle = new google.maps.Circle({
            strokeColor: '#8B6F47',
            strokeOpacity: 0.3,
            strokeWeight: 2,
            fillColor: '#8B6F47',
            fillOpacity: 0.1,
            map: map,
            center: { lat: area.lat, lng: area.lng },
            radius: area.radius * 1000 // Convert km to meters
        });
        
        // Add marker for service area
        const areaMarker = new google.maps.Marker({
            position: { lat: area.lat, lng: area.lng },
            map: map,
            title: `Hizmet Alanı: ${area.name}`,
            icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#7A8B7F">
                        <circle cx="12" cy="12" r="8"/>
                    </svg>
                `),
                scaledSize: new google.maps.Size(20, 20),
                anchor: new google.maps.Point(10, 10)
            }
        });
        
        // Add info window for service area
        const infoWindow = new google.maps.InfoWindow({
            content: `<div><strong>${area.name}</strong><br>Hizmet alanı</div>`
        });
        
        areaMarker.addListener('click', () => {
            infoWindow.open(map, areaMarker);
        });
    });
}

function getDirections() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                drawRoute(userLocation, showroomLocation);
            },
            (error) => {
                // Fallback: use directions service with manual input
                openDirectionsModal();
            }
        );
    } else {
        openDirectionsModal();
    }
}

function drawRoute(origin, destination) {
    const directionsService = new google.maps.DirectionsService();
    const directionsRenderer = new google.maps.DirectionsRenderer({
        draggable: true,
        panel: document.getElementById('directions-panel') || createDirectionsPanel(),
        preserveViewport: false
    });
    
    directionsRenderer.setMap(map);
    
    const request = {
        origin: origin,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC
    };
    
    directionsService.route(request, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
            directionsRenderer.setDirections(result);
            showNotification('Yol tarifi çizildi!', 'success');
        } else {
            console.error('Directions request failed:', status);
            showNotification('Yol tarifi alınamadı', 'error');
        }
    });
}

function createDirectionsPanel() {
    const panel = document.createElement('div');
    panel.id = 'directions-panel';
    panel.className = 'directions-panel';
    document.querySelector('.map-container').appendChild(panel);
    return panel;
}

function openDirectionsModal() {
    const modal = document.createElement('div');
    modal.className = 'directions-modal';
    modal.innerHTML = `
        <div class="directions-modal-content">
            <button class="modal-close">&times;</button>
            <h3>Yol Tarifi</h3>
            <div class="directions-form">
                <div class="form-group">
                    <label>Başlangıç Noktası</label>
                    <input type="text" id="directions-origin" placeholder="Adres girin...">
                </div>
                <div class="form-group">
                    <label>Varış Noktası</label>
                    <input type="text" id="directions-destination" value="${showroomLocation.address}" readonly>
                </div>
                <button class="btn btn-primary" onclick="calculateDirections()">Yol Tarifi Al</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Setup autocomplete
    setupAutocomplete('directions-origin');
}

function calculateDirections() {
    const originInput = document.getElementById('directions-origin');
    const destination = showroomLocation.address;
    
    if (!originInput.value) {
        showNotification('Lütfen başlangıç adresi girin', 'error');
        return;
    }
    
    const directionsService = new google.maps.DirectionsService();
    const directionsRenderer = new google.maps.DirectionsRenderer({
        draggable: true,
        panel: createDirectionsPanel(),
        preserveViewport: false
    });
    
    directionsRenderer.setMap(map);
    
    const request = {
        origin: originInput.value,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC
    };
    
    directionsService.route(request, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
            directionsRenderer.setDirections(result);
            document.querySelector('.directions-modal').remove();
            showNotification('Yol tarifi başarıyla alındı!', 'success');
        } else {
            console.error('Directions request failed:', status);
            showNotification('Yol tarifi alınamadı. Adresi kontrol edin.', 'error');
        }
    });
}

function setupAutocomplete(inputId) {
    const input = document.getElementById(inputId);
    const autocomplete = new google.maps.places.Autocomplete(input);
    
    autocomplete.bindTo('bounds', map);
    
    autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (!place.geometry) {
            console.log('Place has no geometry');
            return;
        }
    });
}

function openStreetView() {
    // Create Street View modal
    const modal = document.createElement('div');
    modal.className = 'street-view-modal';
    modal.innerHTML = `
        <div class="street-view-modal-content">
            <button class="modal-close">&times;</button>
            <div id="street-view-modal-container"></div>
            <div class="street-view-info">
                <h4>Sokak Görünümü</h4>
                <p>Showroom'un dış görünümünü keşfedin</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize Street View in modal
    const streetViewModal = new google.maps.StreetViewPanorama(
        document.getElementById('street-view-modal-container'),
        {
            position: showroomLocation,
            pov: {
                heading: 34,
                pitch: 10
            },
            zoom: 1,
            addressControl: false,
            linksControl: true,
            panControl: false,
            enableCloseButton: false
        }
    );
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function callShowroom() {
    window.location.href = `tel:${showroomLocation.phone}`;
}

function shareLocation() {
    const shareData = {
        title: 'Usta Marangoz Showroom',
        text: showroomLocation.address,
        url: `https://maps.google.com/?q=${encodeURIComponent(showroomLocation.address)}`
    };
    
    if (navigator.share) {
        navigator.share(shareData).catch(err => {
            console.log('Share failed:', err);
            copyLocationLink();
        });
    } else {
        copyLocationLink();
    }
}

function copyLocationLink() {
    const url = `https://maps.google.com/?q=${encodeURIComponent(showroomLocation.address)}`;
    
    // Create temporary input to copy URL
    const input = document.createElement('input');
    input.value = url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    
    showNotification('Konum linki kopyalandı!', 'success');
}

// Fallback for when Google Maps is not available
function initializeFallbackMap() {
    const mapElement = document.getElementById('google-map');
    if (!mapElement) return;
    
    mapElement.innerHTML = `
        <div class="fallback-map">
            <div class="fallback-map-content">
                <h3>Harita Yüklenemedi</h3>
                <p>Google Maps yüklenemedi. Alternatif olarak:</p>
                <div class="fallback-map-actions">
                    <button class="btn btn-primary" onclick="openGoogleMaps()">
                        <i class="fas fa-map"></i> Google Maps Aç
                    </button>
                    <button class="btn btn-secondary" onclick="copyAddress()">
                        <i class="fas fa-copy"></i> Adresi Kopyala
                    </button>
                </div>
                <div class="address-info">
                    <h4>Adresimiz:</h4>
                    <p>${showroomLocation.address}</p>
                    <p><strong>Telefon:</strong> ${showroomLocation.phone}</p>
                    <p><strong>E-posta:</strong> ${showroomLocation.email}</p>
                    <p><strong>Çalışma Saatleri:</strong><br>${showroomLocation.hours}</p>
                </div>
            </div>
        </div>
    `;
}

function openGoogleMaps() {
    const url = `https://maps.google.com/?q=${encodeURIComponent(showroomLocation.address)}`;
    window.open(url, '_blank');
}

function copyAddress() {
    const address = showroomLocation.address;
    
    // Create temporary input to copy address
    const input = document.createElement('input');
    input.value = address;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    
    showNotification('Adres kopyalandı!', 'success');
}

// Check if Google Maps loaded
window.addEventListener('load', () => {
    setTimeout(() => {
        if (typeof google === 'undefined' || !google.maps) {
            console.warn('Google Maps not loaded, using fallback');
            if (document.getElementById('google-map')) {
                initializeFallbackMap();
            }
        }
    }, 3000);
});

function showNotification(message, type = 'info') {
    // Reuse notification function from main script
    if (window.showNotification) {
        window.showNotification(message, type);
    } else {
        console.log(`${type}: ${message}`);
    }
}

// Add CSS for maps
const mapStyles = `
    <style>
        .map-info-window {
            max-width: 280px;
        }
        
        .map-info-window h3 {
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .map-info-window p {
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        .map-info-actions {
            display: flex;
            gap: 0.5rem;
            margin-top: 1rem;
        }
        
        .map-control-btn {
            background: white;
            border: 2px solid var(--primary-wood);
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            color: var(--primary-wood);
        }
        
        .map-control-btn:hover {
            background: var(--primary-wood);
            color: white;
        }
        
        .map-search-input {
            width: 250px;
            padding: 10px;
            border: 2px solid var(--border);
            border-radius: 8px;
            font-family: 'Montserrat', sans-serif;
            margin: 10px;
        }
        
        .map-search-input:focus {
            outline: none;
            border-color: var(--primary-wood);
        }
        
        .directions-panel {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 300px;
            max-height: 400px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            overflow-y: auto;
            z-index: 1000;
        }
        
        .directions-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        
        .directions-modal-content {
            background: white;
            border-radius: 15px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            position: relative;
        }
        
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-secondary);
        }
        
        .directions-form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .directions-form .form-group {
            display: flex;
            flex-direction: column;
        }
        
        .directions-form label {
            margin-bottom: 0.5rem;
            color: var(--text-primary);
            font-weight: 500;
        }
        
        .directions-form input {
            padding: 0.8rem;
            border: 1px solid var(--border);
            border-radius: 8px;
            font-family: 'Montserrat', sans-serif;
        }
        
        .street-view-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        
        .street-view-modal-content {
            width: 90%;
            height: 80%;
            background: white;
            border-radius: 15px;
            overflow: hidden;
            position: relative;
            display: flex;
            flex-direction: column;
        }
        
        #street-view-modal-container {
            flex: 1;
            width: 100%;
        }
        
        .street-view-info {
            padding: 1rem;
            background: white;
            text-align: center;
        }
        
        .street-view-info h4 {
            color: var(--primary-wood);
            margin-bottom: 0.5rem;
        }
        
        .street-view-info p {
            color: var(--text-secondary);
            margin: 0;
        }
        
        .fallback-map {
            width: 100%;
            height: 500px;
            background: var(--gradient-light);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 15px;
        }
        
        .fallback-map-content {
            text-align: center;
            max-width: 400px;
            padding: 2rem;
        }
        
        .fallback-map-content h3 {
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .fallback-map-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin: 2rem 0;
        }
        
        .address-info {
            background: white;
            padding: 1.5rem;
            border-radius: 10px;
            text-align: left;
            margin-top: 2rem;
        }
        
        .address-info h4 {
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .address-info p {
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
            .map-search-input {
                width: 200px;
            }
            
            .directions-panel {
                width: 250px;
                right: 5px;
                top: 5px;
            }
            
            .directions-modal-content {
                padding: 1rem;
            }
            
            .fallback-map-actions {
                flex-direction: column;
            }
            
            .street-view-modal-content {
                width: 95%;
                height: 90%;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', mapStyles);
