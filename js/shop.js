// Shop/E-commerce Functionality

// Product data
const products = [
    {
        id: 1,
        name: "Modern Mutfak Dolabı",
        category: "mutfak",
        material: "ahsap",
        price: 15000,
        image: "https://www.luxury.com.tr/ege-mutfak-projemiz",
        rating: 4.5,
        reviews: 23,
        badge: "Bestseller",
        description: "Modern ve fonksiyonel mutfak dolabı tasarımı"
    },
    {
        id: 2,
        name: "Lüks Yatak Odası Takımı",
        category: "yatak",
        material: "ahsap",
        price: 25000,
        image: "https://ozbaymobilya.com/luxury-yatak-odasi-takimi/",
        rating: 4.8,
        reviews: 15,
        badge: "Premium",
        description: "Doğal ahşaptan lüks yatak odası takımı"
    },
    {
        id: 3,
        name: "Şık TV Ünitesi",
        category: "oturma",
        material: "mdf",
        price: 8000,
        image: "https://www.medusahome.com.tr/guard-luxury-tv-unitesi-somineli",
        rating: 4.2,
        reviews: 31,
        badge: "Popular",
        description: "Modern oturma odası için şık TV ünitesi"
    },
    {
        id: 4,
        name: "Çalışma Masası Seti",
        category: "calisma",
        material: "lake",
        price: 12000,
        image: "https://www.vivense.com/duru-calisma-masasi-beyaz-modeli.html",
        rating: 4.6,
        reviews: 18,
        description: "Ergonomik çalışma masası ve depolama üniteleri"
    },
    {
        id: 5,
        name: "Dekoratif Kitaplık",
        category: "dekorasyon",
        material: "laminate",
        price: 6000,
        image: "https://www.hepsiburada.com/moonlife-tree-dekoratif-kitaplik-bjk-pm-HB00000HVUIH",
        rating: 4.3,
        reviews: 27,
        description: "Modern tasarım dekoratif kitaplık"
    },
    {
        id: 6,
        name: "Klasik Yemek Masası",
        category: "oturma",
        material: "ahsap",
        price: 18000,
        image: "https://enbiyaalemdar.com/urun/neva-klasik-yemek-odasi-takimi/",
        rating: 4.7,
        reviews: 12,
        badge: "Handmade",
        description: "El işçiliği klasik yemek masası"
    }
];

let cart = [];
let wishlist = [];
let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 6;

// Initialize shop
document.addEventListener('DOMContentLoaded', function() {
    initializeShop();
    renderProducts();
    setupEventListeners();
});

function initializeShop() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('furnitureCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Load wishlist from localStorage
    const savedWishlist = localStorage.getItem('furnitureWishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
}

function setupEventListeners() {
    // Filter listeners
    document.getElementById('category-filter').addEventListener('change', applyFilters);
    document.getElementById('material-filter').addEventListener('change', applyFilters);
    document.getElementById('price-filter').addEventListener('change', applyFilters);
    document.getElementById('search-input').addEventListener('input', applyFilters);
    
    // Load more button
    document.getElementById('load-more').addEventListener('click', loadMoreProducts);
    
    // Sort functionality
    const sortSelect = document.createElement('select');
    sortSelect.className = 'filter-select';
    sortSelect.innerHTML = `
        <option value="name">Ada Göre</option>
        <option value="price-low">Fiyat: Düşükten Yükseğe</option>
        <option value="price-high">Fiyat: Yüksekten Düşüğe</option>
        <option value="rating">Değerlendirmeye Göre</option>
    `;
    sortSelect.addEventListener('change', sortProducts);
    
    // Add sort select to filters
    document.querySelector('.shop-filters').appendChild(sortSelect);
}

function applyFilters() {
    const category = document.getElementById('category-filter').value;
    const material = document.getElementById('material-filter').value;
    const priceRange = document.getElementById('price-filter').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    filteredProducts = products.filter(product => {
        // Category filter
        if (category && product.category !== category) return false;
        
        // Material filter
        if (material && product.material !== material) return false;
        
        // Price filter
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(p => {
                if (p === '+') return Infinity;
                return parseInt(p);
            });
            if (product.price < min || product.price > max) return false;
        }
        
        // Search filter
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm)) return false;
        
        return true;
    });
    
    currentPage = 1;
    renderProducts();
}

function sortProducts() {
    const sortValue = document.querySelector('.filter-select:last-child').value;
    
    filteredProducts.sort((a, b) => {
        switch (sortValue) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });
    
    renderProducts();
}

function renderProducts() {
    const shopGrid = document.getElementById('shop-grid');
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    shopGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Update load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (endIndex >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
    
    // Add event listeners to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        const productId = parseInt(card.dataset.productId);
        
        // Add to cart button
        card.querySelector('.product-btn').addEventListener('click', () => addToCart(productId));
        
        // Wishlist button
        card.querySelector('.wishlist-btn').addEventListener('click', () => toggleWishlist(productId));
        
        // Quick view button
        card.querySelector('.quickview-btn').addEventListener('click', () => quickView(productId));
        
        // Update wishlist button state
        if (wishlist.includes(productId)) {
            card.querySelector('.wishlist-btn').classList.add('active');
        }
    });
}

function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="action-btn wishlist-btn" title="Favorilere Ekle">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn quickview-btn" title="Hızlı Görüntüle">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₺${product.price.toLocaleString('tr-TR')}</div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <button class="product-btn">Sepete Ekle</button>
            </div>
        </div>
    `;
}

function getCategoryName(category) {
    const categories = {
        mutfak: 'Mutfak',
        yatak: 'Yatak Odası',
        oturma: 'Oturma Odası',
        calisma: 'Çalışma Odası',
        dekorasyon: 'Dekorasyon'
    };
    return categories[category] || category;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${product.name} sepete eklendi!`, 'success');
    
    // Animate cart icon
    animateCartIcon();
}

function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`${product.name} favorilerden kaldırıldı`, 'info');
    } else {
        wishlist.push(productId);
        showNotification(`${product.name} favorilere eklendi!`, 'success');
    }
    
    localStorage.setItem('furnitureWishlist', JSON.stringify(wishlist));
    
    // Update button state
    const btn = document.querySelector(`.product-card[data-product-id="${productId}"] .wishlist-btn`);
    btn.classList.toggle('active');
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'quickview-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <h3>${product.name}</h3>
                    <div class="product-price">₺${product.price.toLocaleString('tr-TR')}</div>
                    <div class="product-rating">
                        <div class="stars">${generateStars(product.rating)}</div>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <p>${product.description}</p>
                    <div class="product-options">
                        <label>
                            <span>Malzeme:</span>
                            <select class="material-select">
                                <option value="ahsap">Doğal Ahşap</option>
                                <option value="mdf">MDF</option>
                                <option value="lake">Lake</option>
                            </select>
                        </label>
                        <label>
                            <span>Adet:</span>
                            <input type="number" class="quantity-input" value="1" min="1" max="10">
                        </label>
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-secondary wishlist-btn">Favorilere Ekle</button>
                        <button class="btn btn-primary add-to-cart-btn">Sepete Ekle</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        const quantity = parseInt(modal.querySelector('.quantity-input').value);
        addToCart(productId);
        document.body.removeChild(modal);
    });
    
    modal.querySelector('.wishlist-btn').addEventListener('click', () => {
        toggleWishlist(productId);
        modal.querySelector('.wishlist-btn').classList.toggle('active');
    });
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function loadMoreProducts() {
    currentPage++;
    renderProducts();
}

function saveCart() {
    localStorage.setItem('furnitureCart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update cart count in navigation
    let cartIcon = document.querySelector('.cart-icon');
    if (!cartIcon) {
        cartIcon = document.createElement('span');
        cartIcon.className = 'cart-icon';
        cartIcon.innerHTML = `<i class="fas fa-shopping-cart"></i> <span class="cart-count">${cartCount}</span>`;
        document.querySelector('.nav-menu').appendChild(cartIcon);
    } else {
        cartIcon.querySelector('.cart-count').textContent = cartCount;
    }
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            cartIcon.style.animation = '';
        }, 500);
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    switch(type) {
        case 'success':
            notification.style.background = '#28a745';
            break;
        case 'error':
            notification.style.background = '#dc3545';
            break;
        case 'info':
            notification.style.background = '#17a2b8';
            break;
        default:
            notification.style.background = '#6c757d';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Cart sidebar functionality
function createCartSidebar() {
    const cartSidebar = document.createElement('div');
    cartSidebar.id = 'cart-sidebar';
    cartSidebar.innerHTML = `
        <div class="cart-sidebar-content">
            <div class="cart-header">
                <h3>Sepetim</h3>
                <button class="cart-close">&times;</button>
            </div>
            <div class="cart-items">
                <!-- Cart items will be rendered here -->
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Toplam: ₺<span id="cart-total">0</span></span>
                </div>
                <button class="btn btn-primary checkout-btn">Ödeme Yap</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(cartSidebar);
    
    // Add event listeners
    cartSidebar.querySelector('.cart-close').addEventListener('click', closeCartSidebar);
    cartSidebar.querySelector('.checkout-btn').addEventListener('click', proceedToCheckout);
}

function openCartSidebar() {
    if (!document.getElementById('cart-sidebar')) {
        createCartSidebar();
    }
    
    renderCartItems();
    updateCartTotal();
    
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.style.transform = 'translateX(0)';
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.style.transform = 'translateX(100%)';
    }
}

function renderCartItems() {
    const cartItemsContainer = document.querySelector('.cart-items');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Sepetiniz boş</p>';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-product-id="${item.id}">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₺${item.price.toLocaleString('tr-TR')}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">&times;</button>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', updateQuantity);
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', removeFromCart);
    });
}

function updateQuantity(e) {
    const productId = parseInt(e.target.dataset.id);
    const isIncrease = e.target.classList.contains('increase');
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (isIncrease) {
            item.quantity++;
        } else {
            item.quantity = Math.max(1, item.quantity - 1);
        }
        
        saveCart();
        updateCartCount();
        renderCartItems();
        updateCartTotal();
    }
}

function removeFromCart(e) {
    const productId = parseInt(e.target.dataset.id);
    cart = cart.filter(item => item.id !== productId);
    
    saveCart();
    updateCartCount();
    renderCartItems();
    updateCartTotal();
    
    showNotification('Ürün sepetten kaldırıldı', 'info');
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalElement = document.getElementById('cart-total');
    
    if (totalElement) {
        totalElement.textContent = total.toLocaleString('tr-TR');
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Sepetiniz boş', 'error');
        return;
    }
    
    // Redirect to checkout page (placeholder)
    showNotification('Ödeme sayfasına yönlendiriliyorsunuz...', 'info');
    // window.location.href = '/checkout';
}

// Add cart click handler to navigation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', openCartSidebar);
        }
    }, 100);
});

// Add CSS for cart sidebar
const cartStyles = `
    <style>
        .cart-icon {
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 8px;
            transition: all 0.3s ease;
        }
        
        .cart-icon:hover {
            background: rgba(139, 111, 71, 0.1);
        }
        
        .cart-count {
            background: var(--gradient-accent);
            color: white;
            border-radius: 50%;
            padding: 0.2rem 0.5rem;
            font-size: 0.8rem;
            margin-left: 0.5rem;
        }
        
        #cart-sidebar {
            position: fixed;
            top: 0;
            right: -400px;
            width: 400px;
            height: 100vh;
            background: white;
            box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transition: transform 0.3s ease;
        }
        
        .cart-sidebar-content {
            display: flex;
            flex-direction: column;
            height: 100%;
        }
        
        .cart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid var(--border);
        }
        
        .cart-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-secondary);
        }
        
        .cart-items {
            flex: 1;
            overflow-y: auto;
            padding: 1rem;
        }
        
        .cart-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            border-bottom: 1px solid var(--border);
        }
        
        .cart-item img {
            width: 60px;
            height: 60px;
            object-fit: cover;
            border-radius: 8px;
        }
        
        .cart-item-info {
            flex: 1;
        }
        
        .cart-item-quantity {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .quantity-btn {
            width: 30px;
            height: 30px;
            border: 1px solid var(--border);
            background: white;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .quantity-btn:hover {
            background: var(--primary-wood);
            color: white;
        }
        
        .cart-item-remove {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: var(--text-secondary);
        }
        
        .cart-footer {
            padding: 1.5rem;
            border-top: 1px solid var(--border);
        }
        
        .cart-total {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 1rem;
            text-align: right;
        }
        
        .empty-cart {
            text-align: center;
            color: var(--text-light);
            padding: 2rem;
        }
        
        .quickview-modal {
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
        
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 800px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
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
            z-index: 1;
        }
        
        .modal-body {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            padding: 2rem;
        }
        
        .modal-image img {
            width: 100%;
            height: auto;
            border-radius: 10px;
        }
        
        .product-options {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin: 1rem 0;
        }
        
        .product-options label {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .product-options select,
        .product-options input {
            padding: 0.5rem;
            border: 1px solid var(--border);
            border-radius: 6px;
        }
        
        .modal-actions {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
        
        .wishlist-btn.active {
            color: #e74c3c !important;
        }
        
        @media (max-width: 768px) {
            #cart-sidebar {
                width: 100%;
                right: -100%;
            }
            
            .modal-body {
                grid-template-columns: 1fr;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', cartStyles);
