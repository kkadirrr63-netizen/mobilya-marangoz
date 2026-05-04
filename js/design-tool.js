// Design Tool Functionality

let canvas, ctx;
let isDrawing = false;
let currentTool = 'select';
let selectedObject = null;
let objects = [];
let furnitureLibrary = [];
let roomWidth = 400;
let roomHeight = 300;
let gridSize = 20;

// Furniture items for the library
const furnitureItems = {
    seating: [
        { id: 'sofa', name: 'Koltuk', width: 180, height: 80, icon: '🛋️' },
        { id: 'armchair', name: 'Beri Koltuk', width: 80, height: 80, icon: '🪑' },
        { id: 'chair', name: 'Sandalye', width: 50, height: 50, icon: '🪑' }
    ],
    tables: [
        { id: 'dining-table', name: 'Yemek Masası', width: 160, height: 100, icon: '🍽️' },
        { id: 'coffee-table', name: 'Sehpa', width: 100, height: 60, icon: '☕' },
        { id: 'desk', name: 'Çalışma Masası', width: 140, height: 70, icon: '💻' }
    ],
    storage: [
        { id: 'bookshelf', name: 'Kitaplık', width: 80, height: 30, icon: '📚' },
        { id: 'wardrobe', name: 'Dolap', width: 100, height: 60, icon: '🚪' },
        { id: 'cabinet', name: 'Masa', width: 120, height: 60, icon: '🗄️' }
    ],
    lighting: [
        { id: 'lamp', name: 'Lamba', width: 30, height: 30, icon: '💡' },
        { id: 'chandelier', name: 'Avize', width: 60, height: 60, icon: '🪔' }
    ]
};

// Initialize design tool
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('design-tool')) {
        initializeDesignTool();
        setupToolPalette();
        setupFurnitureLibrary();
        setupCanvasTools();
        setupRoomDimensions();
        setupDesignActions();
    }
});

function initializeDesignTool() {
    canvas = document.getElementById('design-canvas');
    if (!canvas) return;
    
    // Create canvas context
    const canvasElement = document.createElement('canvas');
    canvasElement.width = canvas.offsetWidth;
    canvasElement.height = canvas.offsetHeight;
    canvas.appendChild(canvasElement);
    
    ctx = canvasElement.getContext('2d');
    
    // Set up canvas events
    canvasElement.addEventListener('mousedown', handleMouseDown);
    canvasElement.addEventListener('mousemove', handleMouseMove);
    canvasElement.addEventListener('mouseup', handleMouseUp);
    canvasElement.addEventListener('touchstart', handleTouchStart);
    canvasElement.addEventListener('touchmove', handleTouchMove);
    canvasElement.addEventListener('touchend', handleTouchEnd);
    
    // Initial render
    renderCanvas();
}

function setupToolPalette() {
    const toolButtons = document.querySelectorAll('.tool-btn');
    toolButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tool = btn.dataset.tool;
            selectTool(tool);
            
            // Update active state
            toolButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Select default tool
    selectTool('select');
    document.querySelector('.tool-btn[data-tool="select"]').classList.add('active');
}

function selectTool(tool) {
    currentTool = tool;
    
    // Update cursor
    const canvasElement = canvas.querySelector('canvas');
    if (canvasElement) {
        switch(tool) {
            case 'select':
                canvasElement.style.cursor = 'default';
                break;
            case 'furniture':
                canvasElement.style.cursor = 'crosshair';
                break;
            case 'measure':
                canvasElement.style.cursor = 'crosshair';
                break;
            case 'text':
                canvasElement.style.cursor = 'text';
                break;
            case 'color':
                canvasElement.style.cursor = 'pointer';
                break;
            default:
                canvasElement.style.cursor = 'default';
        }
    }
}

function setupFurnitureLibrary() {
    const categoryButtons = document.querySelectorAll('.furniture-category');
    const itemsContainer = document.querySelector('.furniture-items');
    
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // Update active state
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Load furniture items
            loadFurnitureItems(category);
        });
    });
    
    // Load default category
    loadFurnitureItems('seating');
}

function loadFurnitureItems(category) {
    const itemsContainer = document.querySelector('.furniture-items');
    if (!itemsContainer) return;
    
    const items = furnitureItems[category] || [];
    
    const itemsHTML = items.map(item => `
        <div class="furniture-item" data-furniture-id="${item.id}" data-category="${category}">
            <div class="furniture-icon">${item.icon}</div>
            <div class="furniture-name">${item.name}</div>
        </div>
    `).join('');
    
    itemsContainer.innerHTML = itemsHTML;
    
    // Add click handlers
    itemsContainer.querySelectorAll('.furniture-item').forEach(item => {
        item.addEventListener('click', () => {
            const furnitureId = item.dataset.furnitureId;
            const category = item.dataset.category;
            selectFurniture(furnitureId, category);
        });
    });
}

function selectFurniture(furnitureId, category) {
    const furniture = furnitureItems[category].find(item => item.id === furnitureId);
    if (!furniture) return;
    
    // Create furniture object
    const furnitureObj = {
        id: Date.now(),
        type: furnitureId,
        name: furniture.name,
        x: 50,
        y: 50,
        width: furniture.width,
        height: furniture.height,
        rotation: 0,
        color: '#8B6F47',
        category: category,
        icon: furniture.icon
    };
    
    objects.push(furnitureObj);
    renderCanvas();
    
    // Switch to select tool
    selectTool('select');
    document.querySelector('.tool-btn[data-tool="select"]').click();
    
    // Select the new object
    selectedObject = furnitureObj;
    updatePropertiesPanel();
}

function setupCanvasTools() {
    // Undo button
    document.getElementById('undo-btn').addEventListener('click', undo);
    
    // Redo button
    document.getElementById('redo-btn').addEventListener('click', redo);
    
    // Clear button
    document.getElementById('clear-btn').addEventListener('click', clearCanvas);
    
    // Save button
    document.getElementById('save-btn').addEventListener('click', saveDesign);
    
    // Export button
    document.getElementById('export-btn').addEventListener('click', exportDesign);
}

function setupRoomDimensions() {
    const widthInput = document.getElementById('room-width');
    const heightInput = document.getElementById('room-height');
    
    if (widthInput && heightInput) {
        widthInput.addEventListener('change', updateRoomDimensions);
        heightInput.addEventListener('change', updateRoomDimensions);
    }
}

function updateRoomDimensions() {
    const widthInput = document.getElementById('room-width');
    const heightInput = document.getElementById('room-height');
    
    if (widthInput && heightInput) {
        roomWidth = parseInt(widthInput.value) || 400;
        roomHeight = parseInt(heightInput.value) || 300;
        renderCanvas();
    }
}

function setupDesignActions() {
    // Load template button
    document.getElementById('load-template').addEventListener('click', loadTemplate);
    
    // Get quote button
    document.getElementById('get-quote').addEventListener('click', getQuote);
}

function handleMouseDown(e) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (currentTool === 'select') {
        // Check if clicking on an object
        selectedObject = getObjectAt(x, y);
        updatePropertiesPanel();
        if (selectedObject) {
            isDrawing = true;
            // Store initial position for dragging
            selectedObject.dragStartX = x - selectedObject.x;
            selectedObject.dragStartY = y - selectedObject.y;
        }
    } else if (currentTool === 'furniture') {
        // Add furniture at click position
        const furnitureId = prompt('Furniture ID (sofa, chair, table, etc.):');
        if (furnitureId) {
            addFurnitureAt(furnitureId, x, y);
        }
    } else if (currentTool === 'text') {
        const text = prompt('Metin girin:');
        if (text) {
            addTextAt(text, x, y);
        }
    }
    
    renderCanvas();
}

function handleMouseMove(e) {
    if (!isDrawing || !selectedObject) return;
    
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (currentTool === 'select' && selectedObject.dragStartX !== undefined) {
        // Move object
        selectedObject.x = x - selectedObject.dragStartX;
        selectedObject.y = y - selectedObject.dragStartY;
        
        // Snap to grid
        selectedObject.x = Math.round(selectedObject.x / gridSize) * gridSize;
        selectedObject.y = Math.round(selectedObject.y / gridSize) * gridSize;
        
        // Keep within bounds
        selectedObject.x = Math.max(0, Math.min(selectedObject.x, roomWidth - selectedObject.width));
        selectedObject.y = Math.max(0, Math.min(selectedObject.y, roomHeight - selectedObject.height));
        
        updatePropertiesPanel();
        renderCanvas();
    }
}

function handleMouseUp(e) {
    isDrawing = false;
    if (selectedObject) {
        delete selectedObject.dragStartX;
        delete selectedObject.dragStartY;
    }
}

function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    e.target.dispatchEvent(mouseEvent);
}

function handleTouchMove(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    e.target.dispatchEvent(mouseEvent);
}

function handleTouchEnd(e) {
    e.preventDefault();
    const mouseEvent = new MouseEvent('mouseup', {});
    e.target.dispatchEvent(mouseEvent);
}

function getObjectAt(x, y) {
    // Check objects in reverse order (top to bottom)
    for (let i = objects.length - 1; i >= 0; i--) {
        const obj = objects[i];
        if (x >= obj.x && x <= obj.x + obj.width &&
            y >= obj.y && y <= obj.y + obj.height) {
            return obj;
        }
    }
    return null;
}

function addFurnitureAt(furnitureId, x, y) {
    // Find furniture in library
    let furniture = null;
    for (const category in furnitureItems) {
        const found = furnitureItems[category].find(item => item.id === furnitureId);
        if (found) {
            furniture = found;
            break;
        }
    }
    
    if (!furniture) return;
    
    // Create furniture object
    const furnitureObj = {
        id: Date.now(),
        type: furnitureId,
        name: furniture.name,
        x: Math.round(x / gridSize) * gridSize,
        y: Math.round(y / gridSize) * gridSize,
        width: furniture.width,
        height: furniture.height,
        rotation: 0,
        color: '#8B6F47',
        category: category,
        icon: furniture.icon
    };
    
    objects.push(furnitureObj);
    selectedObject = furnitureObj;
    updatePropertiesPanel();
}

function addTextAt(text, x, y) {
    const textObj = {
        id: Date.now(),
        type: 'text',
        text: text,
        x: x,
        y: y,
        fontSize: 16,
        color: '#333333',
        rotation: 0
    };
    
    objects.push(textObj);
    selectedObject = textObj;
    updatePropertiesPanel();
}

function renderCanvas() {
    const canvasElement = canvas.querySelector('canvas');
    if (!canvasElement || !ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Draw grid
    drawGrid();
    
    // Draw room boundaries
    drawRoomBoundaries();
    
    // Draw objects
    objects.forEach(obj => {
        if (obj.type === 'text') {
            drawText(obj);
        } else {
            drawFurniture(obj);
        }
    });
    
    // Draw selection
    if (selectedObject) {
        drawSelection(selectedObject);
    }
}

function drawGrid() {
    const canvasElement = canvas.querySelector('canvas');
    const scale = canvasElement.width / roomWidth;
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    
    // Vertical lines
    for (let x = 0; x <= roomWidth; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x * scale, 0);
        ctx.lineTo(x * scale, canvasElement.height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= roomHeight; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y * scale);
        ctx.lineTo(canvasElement.width, y * scale);
        ctx.stroke();
    }
}

function drawRoomBoundaries() {
    const canvasElement = canvas.querySelector('canvas');
    const scale = canvasElement.width / roomWidth;
    
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, roomWidth * scale, roomHeight * scale);
}

function drawFurniture(obj) {
    const canvasElement = canvas.querySelector('canvas');
    const scale = canvasElement.width / roomWidth;
    
    ctx.save();
    
    // Apply rotation
    if (obj.rotation) {
        ctx.translate(obj.x * scale + (obj.width * scale) / 2, obj.y * scale + (obj.height * scale) / 2);
        ctx.rotate(obj.rotation * Math.PI / 180);
        ctx.translate(-(obj.x * scale + (obj.width * scale) / 2), -(obj.y * scale + (obj.height * scale) / 2));
    }
    
    // Draw furniture rectangle
    ctx.fillStyle = obj.color;
    ctx.fillRect(obj.x * scale, obj.y * scale, obj.width * scale, obj.height * scale);
    
    // Draw border
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 1;
    ctx.strokeRect(obj.x * scale, obj.y * scale, obj.width * scale, obj.height * scale);
    
    // Draw icon/text
    if (obj.icon) {
        ctx.font = `${Math.min(obj.width * scale / 2, 30)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(obj.icon, (obj.x + obj.width / 2) * scale, (obj.y + obj.height / 2) * scale);
    } else {
        ctx.font = `${Math.min(obj.width * scale / 8, 12)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(obj.name, (obj.x + obj.width / 2) * scale, (obj.y + obj.height / 2) * scale);
    }
    
    ctx.restore();
}

function drawText(obj) {
    const canvasElement = canvas.querySelector('canvas');
    const scale = canvasElement.width / roomWidth;
    
    ctx.save();
    
    ctx.font = `${obj.fontSize}px Arial`;
    ctx.fillStyle = obj.color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    
    if (obj.rotation) {
        ctx.translate(obj.x * scale, obj.y * scale);
        ctx.rotate(obj.rotation * Math.PI / 180);
        ctx.fillText(obj.text, 0, 0);
    } else {
        ctx.fillText(obj.text, obj.x * scale, obj.y * scale);
    }
    
    ctx.restore();
}

function drawSelection(obj) {
    const canvasElement = canvas.querySelector('canvas');
    const scale = canvasElement.width / roomWidth;
    
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(obj.x * scale - 2, obj.y * scale - 2, obj.width * scale + 4, obj.height * scale + 4);
    ctx.setLineDash([]);
}

function updatePropertiesPanel() {
    if (!selectedObject) {
        // Clear properties panel
        document.getElementById('prop-width').value = '';
        document.getElementById('prop-height').value = '';
        document.getElementById('prop-color').value = '#000000';
        document.getElementById('prop-rotation').value = 0;
        return;
    }
    
    // Update properties panel with selected object data
    document.getElementById('prop-width').value = selectedObject.width || '';
    document.getElementById('prop-height').value = selectedObject.height || '';
    document.getElementById('prop-color').value = selectedObject.color || '#000000';
    document.getElementById('prop-rotation').value = selectedObject.rotation || 0;
    
    // Add event listeners for property changes
    document.getElementById('prop-width').addEventListener('input', updateObjectProperty);
    document.getElementById('prop-height').addEventListener('input', updateObjectProperty);
    document.getElementById('prop-color').addEventListener('input', updateObjectProperty);
    document.getElementById('prop-rotation').addEventListener('input', updateObjectProperty);
}

function updateObjectProperty() {
    if (!selectedObject) return;
    
    selectedObject.width = parseInt(document.getElementById('prop-width').value) || selectedObject.width;
    selectedObject.height = parseInt(document.getElementById('prop-height').value) || selectedObject.height;
    selectedObject.color = document.getElementById('prop-color').value;
    selectedObject.rotation = parseInt(document.getElementById('prop-rotation').value) || 0;
    
    renderCanvas();
}

function undo() {
    // Simple undo - remove last object
    if (objects.length > 0) {
        objects.pop();
        selectedObject = null;
        updatePropertiesPanel();
        renderCanvas();
    }
}

function redo() {
    // Simple redo - would need to store history for proper implementation
    showNotification('Redo fonksiyonu yakında eklenecek', 'info');
}

function clearCanvas() {
    if (confirm('Tüm tasarımı silmek istediğinizden emin misiniz?')) {
        objects = [];
        selectedObject = null;
        updatePropertiesPanel();
        renderCanvas();
        showNotification('Tasarım temizlendi', 'info');
    }
}

function saveDesign() {
    const designData = {
        roomWidth: roomWidth,
        roomHeight: roomHeight,
        objects: objects,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem('furnitureDesign', JSON.stringify(designData));
    
    showNotification('Tasarım kaydedildi!', 'success');
}

function exportDesign() {
    const designData = {
        roomWidth: roomWidth,
        roomHeight: roomHeight,
        objects: objects,
        timestamp: new Date().toISOString()
    };
    
    // Create download link
    const dataStr = JSON.stringify(designData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `furniture-design-${Date.now()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Tasarım dışa aktarıldı!', 'success');
}

function loadTemplate() {
    const templates = [
        {
            name: 'Modern Oturma Odası',
            objects: [
                { type: 'sofa', x: 100, y: 150, width: 180, height: 80, color: '#8B6F47' },
                { type: 'coffee-table', x: 150, y: 250, width: 100, height: 60, color: '#A0826D' },
                { type: 'armchair', x: 50, y: 180, width: 80, height: 80, color: '#D4A574' },
                { type: 'armchair', x: 300, y: 180, width: 80, height: 80, color: '#D4A574' }
            ]
        },
        {
            name: 'Çalışma Odası',
            objects: [
                { type: 'desk', x: 100, y: 100, width: 140, height: 70, color: '#8B6F47' },
                { type: 'chair', x: 120, y: 190, width: 50, height: 50, color: '#A0826D' },
                { type: 'bookshelf', x: 50, y: 50, width: 80, height: 30, color: '#D4A574' },
                { type: 'bookshelf', x: 270, y: 50, width: 80, height: 30, color: '#D4A574' }
            ]
        }
    ];
    
    // Show template selection modal
    const modal = document.createElement('div');
    modal.className = 'template-modal';
    modal.innerHTML = `
        <div class="template-modal-content">
            <button class="modal-close">&times;</button>
            <h3>Şablon Seçin</h3>
            <div class="template-list">
                ${templates.map((template, index) => `
                    <div class="template-item" data-template-index="${index}">
                        <h4>${template.name}</h4>
                        <p>${template.objects.length} obje içerir</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelectorAll('.template-item').forEach(item => {
        item.addEventListener('click', () => {
            const templateIndex = parseInt(item.dataset.templateIndex);
            loadTemplateData(templates[templateIndex]);
            document.body.removeChild(modal);
        });
    });
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function loadTemplateData(template) {
    objects = template.objects.map(obj => ({
        ...obj,
        id: Date.now() + Math.random(),
        rotation: 0
    }));
    
    selectedObject = null;
    updatePropertiesPanel();
    renderCanvas();
    showNotification(`${template.name} şablonu yüklendi!`, 'success');
}

function getQuote() {
    if (objects.length === 0) {
        showNotification('Lütfen önce tasarım yapın', 'error');
        return;
    }
    
    // Calculate estimated price
    const totalPrice = objects.reduce((sum, obj) => {
        if (obj.type === 'text') return sum;
        return sum + (obj.width * obj.height * 2); // Simple pricing formula
    }, 0);
    
    const quoteData = {
        design: objects,
        roomDimensions: { width: roomWidth, height: roomHeight },
        estimatedPrice: totalPrice,
        timestamp: new Date().toISOString()
    };
    
    // Save quote and redirect to contact form
    localStorage.setItem('furnitureQuote', JSON.stringify(quoteData));
    
    showNotification(`Tahmini fiyat: ₺${totalPrice.toLocaleString('tr-TR')}. İletişim formuna yönlendiriliyorsunuz...`, 'info');
    
    // Scroll to contact section
    setTimeout(() => {
        document.getElementById('iletisim').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

function showNotification(message, type = 'info') {
    // Reuse notification function from main script
    if (window.showNotification) {
        window.showNotification(message, type);
    } else {
        console.log(`${type}: ${message}`);
    }
}

// Add CSS for design tool
const designToolStyles = `
    <style>
        .template-modal {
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
        
        .template-modal-content {
            background: white;
            border-radius: 15px;
            padding: 2rem;
            max-width: 500px;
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
        
        .template-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin-top: 1.5rem;
        }
        
        .template-item {
            padding: 1rem;
            border: 2px solid var(--border);
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .template-item:hover {
            border-color: var(--primary-wood);
            background: var(--gradient-light);
        }
        
        .template-item h4 {
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }
        
        .template-item p {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
        
        .furniture-item {
            padding: 0.5rem;
            text-align: center;
            border: 1px solid var(--border);
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .furniture-item:hover {
            border-color: var(--primary-wood);
            background: var(--gradient-light);
        }
        
        .furniture-icon {
            font-size: 1.5rem;
            margin-bottom: 0.25rem;
        }
        
        .furniture-name {
            font-size: 0.8rem;
            color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
            .template-modal-content {
                padding: 1rem;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', designToolStyles);
