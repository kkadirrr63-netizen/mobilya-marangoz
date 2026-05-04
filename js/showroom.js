// Virtual Showroom Functionality

let panoramaViewer;
let currentRoom = 'living';
let isAutoTour = false;
let tourInterval;

// Room data
const rooms = {
    living: {
        name: 'Oturma Odası',
        description: 'Modern oturma odası tasarımımızda en son mobilya trendlerini ve kaliteli işçiliği bir arada görebilirsiniz.',
        products: ['Modern TV Ünitesi', 'Lüks Koltuk Takımı', 'Şık Aydınlatma'],
        panorama: 'images/panoramas/living-room.jpg',
        hotspots: [
            { x: 25, y: 40, title: 'TV Ünitesi', description: 'Modern ahşap TV ünitesi' },
            { x: 50, y: 30, title: 'Koltuk Takımı', description: 'Deri koltuk takımı' },
            { x: 75, y: 45, title: 'Aydınlatma', description: 'Tavan aydınlatma sistemi' }
        ]
    },
    kitchen: {
        name: 'Mutfak',
        description: 'Fonksiyonel ve estetik mutfak tasarımlarımızda pratik çözümler ve modern detaylar buluşacaksınız.',
        products: ['Modern Mutfak Dolabı', 'Ada Mutfak', 'Aydınlatma Sistemi'],
        panorama: 'images/panoramas/kitchen.jpg',
        hotspots: [
            { x: 30, y: 35, title: 'Mutfak Dolabı', description: 'Lake kaplama mutfak dolabı' },
            { x: 60, y: 25, title: 'Tezgah', description: 'Granit tezgah' },
            { x: 45, y: 50, title: 'Buzdolabı', description: 'Entegre buzdolabı' }
        ]
    },
    bedroom: {
        name: 'Yatak Odası',
        description: 'Konforlu ve şık yatak odası tasarımlarımızla dinlenme alanlarınızı daha özel kılın.',
        products: ['Yatak Odası Takımı', 'Gardırop', 'Ayna'],
        panorama: 'images/panoramas/bedroom.jpg',
        hotspots: [
            { x: 40, y: 30, title: 'Yatak', description: 'Kingsize yatak' },
            { x: 65, y: 40, title: 'Gardırop', description: '6 kapılı gardırop' },
            { x: 20, y: 45, title: 'Komodin', description: 'Modern komodin' }
        ]
    },
    office: {
        name: 'Çalışma Odası',
        description: 'Ergonomik ve verimli çalışma odası tasarımlarıyla iş alanınızı optimize edin.',
        products: ['Çalışma Masası', 'Kitaplık', 'Ofis Koltuğu'],
        panorama: 'images/panoramas/office.jpg',
        hotspots: [
            { x: 35, y: 35, title: 'Çalışma Masası', description: 'Ahşap çalışma masası' },
            { x: 55, y: 25, title: 'Kitaplık', description: '5 raf kitaplık' },
            { x: 25, y: 50, title: 'Koltuk', description: 'Ergonomik ofis koltuğu' }
        ]
    },
    workshop: {
        name: 'Atölye',
        description: 'Modern atölyemizde geleneksel zanaatkarlıkla teknolojiyi birleştirerek kaliteli ürünler üretiyoruz.',
        products: ['Atölye Ekipmanları', 'İş Alanları', 'Depolama'],
        panorama: 'images/panoramas/workshop.jpg',
        hotspots: [
            { x: 30, y: 40, title: 'Tezgah', description: 'Ahşap işleme tezgahı' },
            { x: 60, y: 30, title: 'Makineler', description: 'CNC makineleri' },
            { x: 45, y: 50, title: 'Depo', description: 'Malzeme depolama alanı' }
        ]
    }
};

// Initialize showroom
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('virtual-showroom')) {
        initializeShowroom();
        setupRoomSelector();
        setupShowroomControls();
    }
});

function initializeShowroom() {
    // Check if Pannellum is loaded
    if (typeof pannellum === 'undefined') {
        console.warn('Pannellum library not loaded, using fallback');
        initializeFallbackShowroom();
        return;
    }
    
    const container = document.getElementById('panorama-container');
    if (!container) return;
    
    // Initialize Pannellum viewer
    panoramaViewer = pannellum.viewer(container.id, {
        "type": "equirectangular",
        "autoLoad": true,
        "autoRotate": -2,
        "autoRotateInactivityDelay": 1000,
        "compass": true,
        "northOffset": 270,
        "sceneFadeDuration": 1000,
        "hotSpots": [
            {
                "pitch": -10,
                "yaw": 0,
                "type": "info",
                "text": "360° Sanal Tur",
                "CSSClass": "custom-hotspot"
            }
        ],
        "scenes": {
            "living": {
                "panorama": rooms.living.panorama,
                "title": rooms.living.name,
                "hotSpots": generateHotspots(rooms.living.hotspots)
            },
            "kitchen": {
                "panorama": rooms.kitchen.panorama,
                "title": rooms.kitchen.name,
                "hotSpots": generateHotspots(rooms.kitchen.hotspots)
            },
            "bedroom": {
                "panorama": rooms.bedroom.panorama,
                "title": rooms.bedroom.name,
                "hotSpots": generateHotspots(rooms.bedroom.hotspots)
            },
            "office": {
                "panorama": rooms.office.panorama,
                "title": rooms.office.name,
                "hotSpots": generateHotspots(rooms.office.hotspots)
            },
            "workshop": {
                "panorama": rooms.workshop.panorama,
                "title": rooms.workshop.name,
                "hotSpots": generateHotspots(rooms.workshop.hotspots)
            }
        }
    });
    
    // Remove placeholder
    const placeholder = container.querySelector('.showroom-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    // Set initial scene
    loadRoom('living');
}

function initializeFallbackShowroom() {
    // Fallback for when Pannellum is not available
    const container = document.getElementById('panorama-container');
    if (!container) return;
    
    container.innerHTML = `
        <div class="fallback-showroom">
            <div class="fallback-image">
                <img src="${rooms.living.panorama}" alt="${rooms.living.name}" />
            </div>
            <div class="fallback-controls">
                <button class="fallback-btn" onclick="changeRoomFallback('kitchen')">Mutfak</button>
                <button class="fallback-btn" onclick="changeRoomFallback('bedroom')">Yatak Odası</button>
                <button class="fallback-btn" onclick="changeRoomFallback('office')">Çalışma Odası</button>
                <button class="fallback-btn" onclick="changeRoomFallback('workshop')">Atölye</button>
            </div>
        </div>
    `;
    
    // Remove placeholder
    const placeholder = container.querySelector('.showroom-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
}

function generateHotspots(hotspots) {
    return hotspots.map((spot, index) => ({
        "pitch": -10,
        "yaw": (index * 72) - 180, // Distribute hotspots around 360 degrees
        "type": "info",
        "text": spot.title,
        "CSSClass": "custom-hotspot",
        "createTooltipFunc": hotspot => {
            const tooltip = document.createElement('div');
            tooltip.className = 'hotspot-tooltip';
            tooltip.innerHTML = `
                <h4>${spot.title}</h4>
                <p>${spot.description}</p>
            `;
            return tooltip;
        }
    }));
}

function setupRoomSelector() {
    const roomButtons = document.querySelectorAll('.room-btn');
    
    roomButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const room = btn.dataset.room;
            loadRoom(room);
            
            // Update active state
            roomButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function setupShowroomControls() {
    // Fullscreen button
    document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
    
    // VR mode button
    document.getElementById('vr-mode-btn').addEventListener('click', toggleVRMode);
    
    // Auto tour button
    document.getElementById('tour-btn').addEventListener('click', toggleAutoTour);
}

function loadRoom(roomName) {
    currentRoom = roomName;
    const room = rooms[roomName];
    
    if (!room) return;
    
    // Update room info
    document.getElementById('room-description').textContent = room.description;
    
    // Update products list
    const productsList = document.getElementById('room-products-list');
    if (productsList) {
        productsList.innerHTML = room.products.map(product => `<li>${product}</li>`).join('');
    }
    
    // Load panorama
    if (panoramaViewer) {
        panoramaViewer.loadScene(roomName);
    } else {
        // Fallback handling
        changeRoomFallback(roomName);
    }
}

function toggleFullscreen() {
    const container = document.getElementById('panorama-container');
    if (!container) return;
    
    if (!document.fullscreenElement) {
        container.requestFullscreen().catch(err => {
            console.error('Error attempting to enable fullscreen:', err);
            showNotification('Tarayıcınız tam ekran modunu desteklemiyor', 'error');
        });
    } else {
        document.exitFullscreen();
    }
}

function toggleVRMode() {
    if (navigator.xr && navigator.xr.isSessionSupported) {
        navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
            if (supported) {
                initVRSession();
            } else {
                showVRFallback();
            }
        });
    } else {
        showVRFallback();
    }
}

function initVRSession() {
    navigator.xr.requestSession('immersive-vr').then((session) => {
        showNotification('VR modu başlatılıyor...', 'info');
        
        session.addEventListener('end', () => {
            showNotification('VR modu sonlandırıldı', 'info');
        });
        
        // This would require full WebXR implementation
        showVRPlaceholder();
    }).catch((error) => {
        console.error('VR session error:', error);
        showVRFallback();
    });
}

function showVRFallback() {
    const modal = document.createElement('div');
    modal.className = 'vr-modal';
    modal.innerHTML = `
        <div class="vr-modal-content">
            <button class="modal-close">&times;</button>
            <h3>VR Deneyimi</h3>
            <p>Sanal showroom'u VR ile deneyimlemek için:</p>
            <div class="vr-options">
                <div class="vr-option">
                    <div class="vr-device">
                        <i class="fas fa-vr-cardboard"></i>
                    </div>
                    <p>VR gözlük gereklidir</p>
                </div>
                <div class="vr-option">
                    <button class="btn btn-primary" onclick="openMobileVR()">
                        <i class="fas fa-mobile-alt"></i> Mobil VR Uygulaması
                    </button>
                </div>
            </div>
            <div class="vr-instructions">
                <h4>VR için gereksinimler:</h4>
                <ul>
                    <li>VR gözlük (Oculus, HTC Vive, etc.)</li>
                    <li>WebXR destekli tarayıcı</li>
                    <li>Güçlü bilgisayar</li>
                </ul>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close handlers
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function showVRPlaceholder() {
    showNotification('VR özelliği yakında kullanıma sunulacak!', 'info');
}

function openMobileVR() {
    window.open('https://ustamarangoz.com/mobile-vr', '_blank');
}

function toggleAutoTour() {
    const btn = document.getElementById('tour-btn');
    
    if (isAutoTour) {
        stopAutoTour();
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-play"></i> Otomatik Tur';
    } else {
        startAutoTour();
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-pause"></i> Turu Durdur';
    }
}

function startAutoTour() {
    isAutoTour = true;
    
    if (panoramaViewer) {
        // Enable auto rotate
        panoramaViewer.startAutoRotate();
        
        // Cycle through rooms
        const roomNames = Object.keys(rooms);
        let currentRoomIndex = 0;
        
        tourInterval = setInterval(() => {
            currentRoomIndex = (currentRoomIndex + 1) % roomNames.length;
            const nextRoom = roomNames[currentRoomIndex];
            
            loadRoom(nextRoom);
            
            // Update room button states
            document.querySelectorAll('.room-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.room === nextRoom) {
                    btn.classList.add('active');
                }
            });
        }, 8000); // Change room every 8 seconds
    } else {
        // Fallback auto tour
        startFallbackTour();
    }
    
    showNotification('Otomatik tur başlatıldı', 'info');
}

function stopAutoTour() {
    isAutoTour = false;
    
    if (panoramaViewer) {
        panoramaViewer.stopAutoRotate();
    }
    
    if (tourInterval) {
        clearInterval(tourInterval);
    }
    
    showNotification('Otomatik tur durduruldu', 'info');
}

function startFallbackTour() {
    const roomNames = Object.keys(rooms);
    let currentRoomIndex = 0;
    
    tourInterval = setInterval(() => {
        currentRoomIndex = (currentRoomIndex + 1) % roomNames.length;
        const nextRoom = roomNames[currentRoomIndex];
        
        changeRoomFallback(nextRoom);
        
        // Update room button states
        document.querySelectorAll('.room-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.room === nextRoom) {
                btn.classList.add('active');
            }
        });
    }, 5000);
    
    showNotification('Otomatik tur başlatıldı', 'info');
}

function changeRoomFallback(roomName) {
    const room = rooms[roomName];
    if (!room) return;
    
    currentRoom = roomName;
    
    // Update room info
    document.getElementById('room-description').textContent = room.description;
    
    // Update products list
    const productsList = document.getElementById('room-products-list');
    if (productsList) {
        productsList.innerHTML = room.products.map(product => `<li>${product}</li>`).join('');
    }
    
    // Update image
    const imageElement = document.querySelector('.fallback-image img');
    if (imageElement) {
        imageElement.src = room.panorama;
        imageElement.alt = room.name;
    }
    
    // Update active button
    document.querySelectorAll('.room-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.room === roomName) {
            btn.classList.add('active');
        }
    });
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('virtual-showroom')) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            navigateRoom('prev');
            break;
        case 'ArrowRight':
            navigateRoom('next');
            break;
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
        case 'Escape':
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
            break;
    }
});

function navigateRoom(direction) {
    const roomNames = Object.keys(rooms);
    const currentIndex = roomNames.indexOf(currentRoom);
    
    let newIndex;
    if (direction === 'next') {
        newIndex = (currentIndex + 1) % roomNames.length;
    } else {
        newIndex = (currentIndex - 1 + roomNames.length) % roomNames.length;
    }
    
    const nextRoom = roomNames[newIndex];
    loadRoom(nextRoom);
    
    // Update button states
    document.querySelectorAll('.room-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.room === nextRoom) {
            btn.classList.add('active');
        }
    });
}

// Touch gestures for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    if (!document.getElementById('virtual-showroom')) return;
    
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    if (!document.getElementById('virtual-showroom')) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // Check for swipe gestures
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (deltaX > 50) {
            navigateRoom('next'); // Swipe right
        } else if (deltaX < -50) {
            navigateRoom('prev'); // Swipe left
        }
    }
});

function showNotification(message, type = 'info') {
    // Reuse notification function from main script
    if (window.showNotification) {
        window.showNotification(message, type);
    } else {
        console.log(`${type}: ${message}`);
    }
}

// Add CSS for showroom
const showroomStyles = `
    <style>
        .fallback-showroom {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            background: #f8f9fa;
        }
        
        .fallback-image {
            flex: 1;
            position: relative;
            overflow: hidden;
        }
        
        .fallback-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .fallback-controls {
            display: flex;
            justify-content: center;
            gap: 1rem;
            padding: 1rem;
            background: white;
            border-top: 1px solid var(--border);
        }
        
        .fallback-btn {
            padding: 0.8rem 1.5rem;
            background: var(--gradient-wood);
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: 500;
        }
        
        .fallback-btn:hover {
            background: var(--gradient-accent);
        }
        
        .vr-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        
        .vr-modal-content {
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            padding: 2rem;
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
        
        .vr-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin: 2rem 0;
        }
        
        .vr-option {
            text-align: center;
        }
        
        .vr-device {
            font-size: 3rem;
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .vr-instructions {
            background: var(--gradient-light);
            padding: 1.5rem;
            border-radius: 10px;
            margin-top: 2rem;
        }
        
        .vr-instructions h4 {
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .vr-instructions ul {
            padding-left: 1.5rem;
        }
        
        .vr-instructions li {
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        .showroom-btn.active {
            background: var(--gradient-wood);
            color: white;
            border-color: var(--primary-wood);
        }
        
        .custom-hotspot {
            background: var(--gradient-accent);
            border-radius: 50%;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .custom-hotspot:hover {
            transform: scale(1.2);
        }
        
        .hotspot-tooltip {
            background: white;
            border: 2px solid var(--primary-wood);
            border-radius: 8px;
            padding: 1rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            max-width: 250px;
        }
        
        .hotspot-tooltip h4 {
            color: var(--primary-wood);
            margin-bottom: 0.5rem;
        }
        
        .hotspot-tooltip p {
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin: 0;
        }
        
        @media (max-width: 768px) {
            .vr-options {
                grid-template-columns: 1fr;
            }
            
            .fallback-controls {
                flex-wrap: wrap;
            }
            
            .fallback-btn {
                font-size: 0.9rem;
                padding: 0.6rem 1rem;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', showroomStyles);
