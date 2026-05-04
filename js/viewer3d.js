// 3D Viewer and AR Functionality

let scene, camera, renderer, controls;
let currentModel;
let currentMaterial = 'oak';
let isRotating = false;
let rotationSpeed = 0.01;

// Material textures and colors
const materials = {
    oak: { color: 0xD4A574, roughness: 0.8, metalness: 0.1 },
    walnut: { color: 0x8B6F47, roughness: 0.7, metalness: 0.1 },
    pine: { color: 0xE8DCC6, roughness: 0.9, metalness: 0.05 },
    cherry: { color: 0xCD7F32, roughness: 0.6, metalness: 0.15 }
};

// Initialize 3D viewer
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('threejs-container')) {
        init3DViewer();
        setupViewerControls();
        setupMaterialSelector();
    }
});

function init3DViewer() {
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    scene.environment = new THREE.Color(0xffffff);

    // Camera setup
    const container = document.getElementById('threejs-container');
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 2;

    // Lighting
    setupLighting();

    // Create initial model
    createFurnitureModel();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();

    // Remove placeholder
    const placeholder = container.querySelector('.viewer-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
}

function setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Directional light (sun)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    // Point lights for better illumination
    const pointLight1 = new THREE.PointLight(0xffffff, 0.5, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.3, 100);
    pointLight2.position.set(-5, 3, -5);
    scene.add(pointLight2);
}

function createFurnitureModel() {
    // Create a sample furniture piece (TV unit)
    const group = new THREE.Group();

    // Main cabinet body
    const cabinetGeometry = new THREE.BoxGeometry(4, 0.8, 0.6);
    const cabinetMaterial = createMaterial(currentMaterial);
    const cabinet = new THREE.Mesh(cabinetGeometry, cabinetMaterial);
    cabinet.position.y = 0.4;
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    group.add(cabinet);

    // Top surface
    const topGeometry = new THREE.BoxGeometry(4.2, 0.1, 0.8);
    const topMaterial = createMaterial(currentMaterial);
    const top = new THREE.Mesh(topGeometry, topMaterial);
    top.position.y = 0.85;
    top.castShadow = true;
    group.add(top);

    // Doors
    const doorGeometry = new THREE.BoxGeometry(1.9, 0.7, 0.05);
    const doorMaterial = createMaterial(currentMaterial);
    
    const leftDoor = new THREE.Mesh(doorGeometry, doorMaterial);
    leftDoor.position.set(-1.05, 0.4, 0.325);
    leftDoor.castShadow = true;
    group.add(leftDoor);

    const rightDoor = new THREE.Mesh(doorGeometry, doorMaterial);
    rightDoor.position.set(1.05, 0.4, 0.325);
    rightDoor.castShadow = true;
    group.add(rightDoor);

    // Handles
    const handleGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.3);
    const handleMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x444444, 
        metalness: 0.8, 
        roughness: 0.2 
    });

    const leftHandle = new THREE.Mesh(handleGeometry, handleMaterial);
    leftHandle.position.set(-0.2, 0.4, 0.35);
    leftHandle.rotation.z = Math.PI / 2;
    group.add(leftHandle);

    const rightHandle = new THREE.Mesh(handleGeometry, handleMaterial);
    rightHandle.position.set(0.2, 0.4, 0.35);
    rightHandle.rotation.z = Math.PI / 2;
    group.add(rightHandle);

    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.4);
    const legMaterial = createMaterial(currentMaterial);
    
    const legPositions = [
        [-1.8, 0.2, -0.3],
        [1.8, 0.2, -0.3],
        [-1.8, 0.2, 0.3],
        [1.8, 0.2, 0.3]
    ];

    legPositions.forEach(pos => {
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(...pos);
        leg.castShadow = true;
        group.add(leg);
    });

    // Add to scene
    currentModel = group;
    scene.add(group);

    // Add floor
    createFloor();
}

function createFloor() {
    const floorGeometry = new THREE.PlaneGeometry(20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xf0f0f0, 
        roughness: 0.8,
        metalness: 0.1
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.1;
    floor.receiveShadow = true;
    scene.add(floor);
}

function createMaterial(materialType) {
    const mat = materials[materialType];
    return new THREE.MeshStandardMaterial({
        color: mat.color,
        roughness: mat.roughness,
        metalness: mat.metalness
    });
}

function setupViewerControls() {
    // Rotate button
    document.getElementById('rotate-btn').addEventListener('click', toggleRotation);

    // Zoom controls
    document.getElementById('zoom-in-btn').addEventListener('click', () => {
        camera.position.multiplyScalar(0.9);
        controls.update();
    });

    document.getElementById('zoom-out-btn').addEventListener('click', () => {
        camera.position.multiplyScalar(1.1);
        controls.update();
    });

    // Reset button
    document.getElementById('reset-btn').addEventListener('click', resetView);

    // AR View button
    document.getElementById('ar-view-btn').addEventListener('click', startARView);
}

function setupMaterialSelector() {
    const materialOptions = document.querySelectorAll('.material-option');
    
    materialOptions.forEach(option => {
        option.addEventListener('click', () => {
            const material = option.dataset.material;
            changeMaterial(material);
            
            // Update active state
            materialOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            // Update product info
            updateProductInfo(material);
        });
    });
}

function changeMaterial(materialType) {
    if (!currentModel) return;

    currentMaterial = materialType;
    const newMaterial = createMaterial(materialType);

    // Update all meshes in the model
    currentModel.traverse((child) => {
        if (child.isMesh && child.material && child.material.color) {
            // Only change wood-colored materials, not metal handles
            if (child.material.color.getHex() !== 0x444444) {
                child.material = newMaterial.clone();
            }
        }
    });
}

function updateProductInfo(material) {
    const materialNames = {
        oak: 'Meşe',
        walnut: 'Ceviz',
        pine: 'Çam',
        cherry: 'Kiraz'
    };

    const materialPrices = {
        oak: 15000,
        walnut: 18000,
        pine: 12000,
        cherry: 20000
    };

    document.getElementById('product-material').textContent = materialNames[material];
    document.getElementById('product-price').textContent = `₺${materialPrices[material].toLocaleString('tr-TR')}`;
}

function toggleRotation() {
    isRotating = !isRotating;
    const btn = document.getElementById('rotate-btn');
    
    if (isRotating) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-pause"></i> Durdur';
    } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-sync-alt"></i> Döndür';
    }
}

function resetView() {
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);
    controls.reset();
    isRotating = false;
    
    const btn = document.getElementById('rotate-btn');
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fas fa-sync-alt"></i> Döndür';
}

function startARView() {
    if (navigator.xr && navigator.xr.isSessionSupported) {
        navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
            if (supported) {
                initARSession();
            } else {
                showNotification('AR cihazınız desteklenmiyor', 'error');
            }
        });
    } else {
        // Fallback to WebXR polyfill or show QR code
        showARFallback();
    }
}

function initARSession() {
    navigator.xr.requestSession('immersive-ar').then((session) => {
        // AR session implementation
        showNotification('AR modu başlatılıyor...', 'info');
        
        session.addEventListener('end', () => {
            showNotification('AR modu sonlandırıldı', 'info');
        });
        
        // This would require full WebXR implementation
        // For now, show a placeholder
        showARPlaceholder();
    }).catch((error) => {
        console.error('AR session error:', error);
        showARFallback();
    });
}

function showARFallback() {
    // Create QR code for mobile AR
    const modal = document.createElement('div');
    modal.className = 'ar-modal';
    modal.innerHTML = `
        <div class="ar-modal-content">
            <button class="modal-close">&times;</button>
            <h3>AR Görünüm</h3>
            <p>Mobilyanızı gerçek ortamda görmek için:</p>
            <div class="ar-options">
                <div class="ar-option">
                    <div class="qr-code">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://ustamarangoz.com/ar" alt="QR Code">
                    </div>
                    <p>Telefonunuzla QR kodu okutun</p>
                </div>
                <div class="ar-option">
                    <button class="btn btn-primary" onclick="openMobileAR()">
                        <i class="fas fa-mobile-alt"></i> Mobil AR Uygulaması
                    </button>
                </div>
            </div>
            <div class="ar-instructions">
                <h4>Nasıl kullanılır:</h4>
                <ol>
                    <li>QR kodu telefonunuzla okutun</li>
                    <li>Mobil uygulamayı indirin</li>
                    <li>Kamerayı odaya yönlendirin</li>
                    <li>Mobilyanızı yerinde görün</li>
                </ol>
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

function showARPlaceholder() {
    showNotification('AR özelliği yakında kullanıma sunulacak!', 'info');
}

function openMobileAR() {
    // Redirect to mobile app or web AR experience
    window.open('https://ustamarangoz.com/mobile-ar', '_blank');
}

function onWindowResize() {
    const container = document.getElementById('threejs-container');
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function animate() {
    requestAnimationFrame(animate);
    
    // Auto rotation
    if (isRotating && currentModel) {
        currentModel.rotation.y += rotationSpeed;
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// Load different furniture models
function loadModel(modelType) {
    if (currentModel) {
        scene.remove(currentModel);
    }
    
    switch(modelType) {
        case 'tv-unit':
            createFurnitureModel();
            break;
        case 'dining-table':
            createDiningTable();
            break;
        case 'bookshelf':
            createBookshelf();
            break;
        case 'wardrobe':
            createWardrobe();
            break;
        default:
            createFurnitureModel();
    }
}

function createDiningTable() {
    const group = new THREE.Group();
    
    // Table top
    const topGeometry = new THREE.BoxGeometry(3, 0.1, 1.5);
    const topMaterial = createMaterial(currentMaterial);
    const top = new THREE.Mesh(topGeometry, topMaterial);
    top.position.y = 0.8;
    top.castShadow = true;
    group.add(top);
    
    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.05, 0.08, 0.8);
    const legMaterial = createMaterial(currentMaterial);
    
    const legPositions = [
        [-1.2, 0.4, -0.6],
        [1.2, 0.4, -0.6],
        [-1.2, 0.4, 0.6],
        [1.2, 0.4, 0.6]
    ];
    
    legPositions.forEach(pos => {
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(...pos);
        leg.castShadow = true;
        group.add(leg);
    });
    
    currentModel = group;
    scene.add(group);
}

function createBookshelf() {
    const group = new THREE.Group();
    
    // Main frame
    const frameGeometry = new THREE.BoxGeometry(2, 2, 0.3);
    const frameMaterial = createMaterial(currentMaterial);
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.y = 1;
    frame.castShadow = true;
    group.add(frame);
    
    // Shelves
    const shelfGeometry = new THREE.BoxGeometry(1.9, 0.1, 0.25);
    const shelfMaterial = createMaterial(currentMaterial);
    
    for (let i = 0; i < 4; i++) {
        const shelf = new THREE.Mesh(shelfGeometry, shelfMaterial);
        shelf.position.set(0, 0.3 + i * 0.5, 0);
        shelf.castShadow = true;
        group.add(shelf);
    }
    
    currentModel = group;
    scene.add(group);
}

function createWardrobe() {
    const group = new THREE.Group();
    
    // Main body
    const bodyGeometry = new THREE.BoxGeometry(2, 2.5, 0.8);
    const bodyMaterial = createMaterial(currentMaterial);
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 1.25;
    body.castShadow = true;
    group.add(body);
    
    // Doors
    const doorGeometry = new THREE.BoxGeometry(0.95, 2.4, 0.05);
    const doorMaterial = createMaterial(currentMaterial);
    
    const leftDoor = new THREE.Mesh(doorGeometry, doorMaterial);
    leftDoor.position.set(-0.5, 1.25, 0.425);
    leftDoor.castShadow = true;
    group.add(leftDoor);
    
    const rightDoor = new THREE.Mesh(doorGeometry, doorMaterial);
    rightDoor.position.set(0.5, 1.25, 0.425);
    rightDoor.castShadow = true;
    group.add(rightDoor);
    
    currentModel = group;
    scene.add(group);
}

// Add CSS for AR modal
const arStyles = `
    <style>
        .ar-modal {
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
        
        .ar-modal-content {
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
        
        .ar-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin: 2rem 0;
        }
        
        .ar-option {
            text-align: center;
        }
        
        .qr-code {
            margin-bottom: 1rem;
        }
        
        .qr-code img {
            border: 2px solid var(--border);
            border-radius: 10px;
        }
        
        .ar-instructions {
            background: var(--gradient-light);
            padding: 1.5rem;
            border-radius: 10px;
            margin-top: 2rem;
        }
        
        .ar-instructions h4 {
            color: var(--primary-wood);
            margin-bottom: 1rem;
        }
        
        .ar-instructions ol {
            padding-left: 1.5rem;
        }
        
        .ar-instructions li {
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        .viewer-btn.active {
            background: var(--gradient-accent);
        }
        
        @media (max-width: 768px) {
            .ar-options {
                grid-template-columns: 1fr;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', arStyles);
