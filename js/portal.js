// Customer Portal Functionality

// User data (in real app, this would come from backend)
let userData = {
    name: 'Ahmet Yılmaz',
    email: 'ahmet.yilmaz@email.com',
    phone: '0555 123 45 67',
    avatar: 'images/user-avatar.jpg',
    memberSince: '2023-01-15',
    totalOrders: 12,
    savedDesigns: 8,
    favorites: 24
};

// Mock order data
const orders = [
    {
        id: 'ORD-001',
        date: '2024-04-15',
        status: 'processing',
        total: 15000,
        items: [
            { name: 'Modern Mutfak Dolabı', quantity: 1, price: 15000 }
        ],
        estimatedDelivery: '2024-05-01'
    },
    {
        id: 'ORD-002',
        date: '2024-03-20',
        status: 'completed',
        total: 25000,
        items: [
            { name: 'Lüks Yatak Odası Takımı', quantity: 1, price: 25000 }
        ],
        deliveryDate: '2024-04-10'
    },
    {
        id: 'ORD-003',
        date: '2024-02-10',
        status: 'shipped',
        total: 8000,
        items: [
            { name: 'Şık TV Ünitesi', quantity: 1, price: 8000 }
        ],
        trackingNumber: 'TR123456789'
    }
];

// Mock design data
const designs = [
    {
        id: 'DES-001',
        name: 'Modern Mutfak Tasarımı',
        date: '2024-04-01',
        thumbnail: 'images/design1.jpg',
        status: 'completed',
        price: 15000
    },
    {
        id: 'DES-002',
        name: 'Oturma Odası Konsepti',
        date: '2024-03-15',
        thumbnail: 'images/design2.jpg',
        status: 'in-progress',
        price: 12000
    },
    {
        id: 'DES-003',
        name: 'Çalışma Odası Projesi',
        date: '2024-02-20',
        thumbnail: 'images/design3.jpg',
        status: 'draft',
        price: 8000
    }
];

// Mock favorites data
const favorites = [
    {
        id: 1,
        name: 'Modern Mutfak Dolabı',
        price: 15000,
        image: 'images/fav1.jpg',
        category: 'mutfak'
    },
    {
        id: 2,
        name: 'Lüks Yatak Odası',
        price: 25000,
        image: 'images/fav2.jpg',
        category: 'yatak'
    },
    {
        id: 3,
        name: 'Şık TV Ünitesi',
        price: 8000,
        image: 'images/fav3.jpg',
        category: 'oturma'
    }
];

// Initialize portal
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('customer-portal')) {
        initializePortal();
        setupPortalNavigation();
        loadDashboardData();
    }
});

function initializePortal() {
    // Check if user is logged in (in real app, this would verify authentication)
    if (!isUserLoggedIn()) {
        showLoginModal();
        return;
    }
    
    // Load user data
    loadUserData();
}

function isUserLoggedIn() {
    // In real app, check authentication token/session
    return localStorage.getItem('userLoggedIn') === 'true';
}

function showLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'login-modal';
    modal.innerHTML = `
        <div class="login-modal-content">
            <h2>Müşteri Girişi</h2>
            <form id="login-form">
                <div class="form-group">
                    <label>E-posta</label>
                    <input type="email" id="login-email" required>
                </div>
                <div class="form-group">
                    <label>Şifre</label>
                    <input type="password" id="login-password" required>
                </div>
                <div class="form-options">
                    <label class="checkbox-label">
                        <input type="checkbox" id="remember-me">
                        <span>Beni hatırla</span>
                    </label>
                    <a href="#" class="forgot-password">Şifremi unuttum</a>
                </div>
                <button type="submit" class="btn btn-primary">Giriş Yap</button>
                <div class="register-link">
                    Hesabınız yok mu? <a href="#" onclick="showRegisterModal()">Kayıt ol</a>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Simulate login (in real app, authenticate with backend)
    if (email && password) {
        localStorage.setItem('userLoggedIn', 'true');
        if (rememberMe) {
            localStorage.setItem('userEmail', email);
        }
        
        // Remove modal
        document.querySelector('.login-modal').remove();
        
        // Reload portal data
        initializePortal();
        showNotification('Giriş başarılı!', 'success');
    } else {
        showNotification('Lütfen tüm alanları doldurun', 'error');
    }
}

function showRegisterModal() {
    const modal = document.createElement('div');
    modal.className = 'login-modal';
    modal.innerHTML = `
        <div class="login-modal-content">
            <h2>Hesap Oluştur</h2>
            <form id="register-form">
                <div class="form-row">
                    <div class="form-group">
                        <label>Adınız</label>
                        <input type="text" id="register-name" required>
                    </div>
                    <div class="form-group">
                        <label>Soyadınız</label>
                        <input type="text" id="register-surname" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>E-posta</label>
                    <input type="email" id="register-email" required>
                </div>
                <div class="form-group">
                    <label>Telefon</label>
                    <input type="tel" id="register-phone" required>
                </div>
                <div class="form-group">
                    <label>Şifre</label>
                    <input type="password" id="register-password" required>
                </div>
                <div class="form-group">
                    <label>Şifre (Tekrar)</label>
                    <input type="password" id="register-password-confirm" required>
                </div>
                <div class="form-options">
                    <label class="checkbox-label">
                        <input type="checkbox" id="agree-terms" required>
                        <span><a href="#">Kullanım koşullarını</a> kabul ediyorum</span>
                    </label>
                </div>
                <button type="submit" class="btn btn-primary">Kayıt Ol</button>
                <div class="register-link">
                    Zaten hesabınız var mı? <a href="#" onclick="showLoginModal()">Giriş yap</a>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function handleRegister(e) {
    e.preventDefault();
    
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;
    
    if (password !== confirmPassword) {
        showNotification('Şifreler eşleşmiyor', 'error');
        return;
    }
    
    // Simulate registration (in real app, send to backend)
    showNotification('Kayıt başarılı! Giriş yapabilirsiniz.', 'success');
    document.querySelector('.login-modal').remove();
    showLoginModal();
}

function setupPortalNavigation() {
    const navButtons = document.querySelectorAll('.portal-nav-btn');
    const tabs = document.querySelectorAll('.portal-tab');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            // Update active states
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.id === targetTab) {
                    tab.classList.add('active');
                    loadTabContent(targetTab);
                }
            });
        });
    });
}

function loadTabContent(tabName) {
    switch(tabName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'orders':
            loadOrdersData();
            break;
        case 'designs':
            loadDesignsData();
            break;
        case 'favorites':
            loadFavoritesData();
            break;
        case 'profile':
            loadProfileData();
            break;
    }
}

function loadUserData() {
    // Update user info in dashboard
    const userNameElement = document.querySelector('.dashboard h3');
    if (userNameElement) {
        userNameElement.textContent = `Hoş Geldiniz, ${userData.name}!`;
    }
}

function loadDashboardData() {
    // Update stats
    const statCards = document.querySelectorAll('.stat-card p');
    if (statCards.length >= 3) {
        statCards[0].textContent = userData.totalOrders;
        statCards[1].textContent = userData.savedDesigns;
        statCards[2].textContent = userData.favorites;
    }
    
    // Load recent orders
    loadRecentOrders();
}

function loadRecentOrders() {
    const recentOrdersContainer = document.querySelector('.recent-orders');
    if (!recentOrdersContainer) return;
    
    const recentOrders = orders.slice(0, 3);
    const ordersHTML = recentOrders.map(order => `
        <div class="order-item">
            <div class="order-info">
                <h5>${order.items[0].name}</h5>
                <p>Sipariş ${order.id}</p>
                <p class="order-date">${formatDate(order.date)}</p>
            </div>
            <div class="order-status">
                <span class="status-badge ${order.status}">${getStatusText(order.status)}</span>
                <p class="order-total">₺${order.total.toLocaleString('tr-TR')}</p>
            </div>
        </div>
    `).join('');
    
    recentOrdersContainer.innerHTML = `
        <h4>En Son Siparişler</h4>
        ${ordersHTML}
    `;
}

function loadOrdersData() {
    const ordersList = document.querySelector('.orders-list');
    if (!ordersList) return;
    
    const ordersHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <h4>Sipariş ${order.id}</h4>
                    <p>${formatDate(order.date)}</p>
                </div>
                <div class="order-status">
                    <span class="status-badge ${order.status}">${getStatusText(order.status)}</span>
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name}</span>
                        <span>${item.quantity} x ₺${item.price.toLocaleString('tr-TR')}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <div class="order-total">
                    <strong>Toplam: ₺${order.total.toLocaleString('tr-TR')}</strong>
                </div>
                <div class="order-actions">
                    ${order.trackingNumber ? `
                        <button class="btn btn-secondary" onclick="trackOrder('${order.trackingNumber}')">
                            Takip Et
                        </button>
                    ` : ''}
                    <button class="btn btn-primary" onclick="viewOrderDetails('${order.id}')">
                        Detaylar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    ordersList.innerHTML = ordersHTML;
}

function loadDesignsData() {
    const designsGrid = document.querySelector('.designs-grid');
    if (!designsGrid) return;
    
    const designsHTML = designs.map(design => `
        <div class="design-card">
            <div class="design-image">
                <img src="${design.thumbnail}" alt="${design.name}">
                <div class="design-status">
                    <span class="status-badge ${design.status}">${getDesignStatusText(design.status)}</span>
                </div>
            </div>
            <div class="design-info">
                <h4>${design.name}</h4>
                <p>${formatDate(design.date)}</p>
                <div class="design-price">
                    <strong>₺${design.price.toLocaleString('tr-TR')}</strong>
                </div>
                <div class="design-actions">
                    <button class="btn btn-secondary" onclick="editDesign('${design.id}')">
                        Düzenle
                    </button>
                    <button class="btn btn-primary" onclick="viewDesign('${design.id}')">
                        Görüntüle
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    designsGrid.innerHTML = designsHTML;
}

function loadFavoritesData() {
    const favoritesGrid = document.querySelector('.favorites-grid');
    if (!favoritesGrid) return;
    
    const favoritesHTML = favorites.map(favorite => `
        <div class="favorite-card">
            <div class="favorite-image">
                <img src="${favorite.image}" alt="${favorite.name}">
                <button class="remove-favorite" onclick="removeFavorite(${favorite.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="favorite-info">
                <h4>${favorite.name}</h4>
                <p>${getCategoryName(favorite.category)}</p>
                <div class="favorite-price">
                    <strong>₺${favorite.price.toLocaleString('tr-TR')}</strong>
                </div>
                <button class="btn btn-primary" onclick="addToCartFromFavorite(${favorite.id})">
                    Sepete Ekle
                </button>
            </div>
        </div>
    `).join('');
    
    favoritesGrid.innerHTML = favoritesHTML;
}

function loadProfileData() {
    const profileForm = document.querySelector('.profile-form');
    if (!profileForm) return;
    
    // Pre-fill form with user data
    profileForm.querySelector('input[type="text"][value="Ahmet Yılmaz"]').value = userData.name;
    profileForm.querySelector('input[type="email"]').value = userData.email;
    profileForm.querySelector('input[type="tel"]').value = userData.phone;
    
    // Add form submit handler
    profileForm.addEventListener('submit', handleProfileUpdate);
}

function handleProfileUpdate(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const updatedData = Object.fromEntries(formData);
    
    // Update user data
    userData.name = updatedData.name + ' ' + updatedData.surname;
    userData.email = updatedData.email;
    userData.phone = updatedData.phone;
    
    // Save to localStorage (in real app, send to backend)
    localStorage.setItem('userData', JSON.stringify(userData));
    
    showNotification('Profil bilgileriniz güncellendi!', 'success');
    
    // Update dashboard
    loadUserData();
}

function trackOrder(trackingNumber) {
    // In real app, open tracking page or modal
    showNotification(`Sipariş takip: ${trackingNumber}`, 'info');
}

function viewOrderDetails(orderId) {
    // In real app, navigate to order details page
    showNotification(`Sipariş detayları: ${orderId}`, 'info');
}

function editDesign(designId) {
    // In real app, open design editor
    window.location.href = '#design-tool';
    showNotification('Tasarım düzenleniyor...', 'info');
}

function viewDesign(designId) {
    // In real app, open design viewer
    showNotification(`Tasarım görüntüleniyor: ${designId}`, 'info');
}

function removeFavorite(productId) {
    const index = favorites.findIndex(f => f.id === productId);
    if (index > -1) {
        favorites.splice(index, 1);
        loadFavoritesData();
        showNotification('Favorilerden kaldırıldı', 'info');
    }
}

function addToCartFromFavorite(productId) {
    const favorite = favorites.find(f => f.id === productId);
    if (favorite) {
        // Add to cart (in real app, use cart system)
        showNotification(`${favorite.name} sepete eklendi!`, 'success');
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
}

function getStatusText(status) {
    const statusTexts = {
        'pending': 'Beklemede',
        'processing': 'İşleniyor',
        'shipped': 'Kargoda',
        'delivered': 'Teslim Edildi',
        'completed': 'Tamamlandı'
    };
    return statusTexts[status] || status;
}

function getDesignStatusText(status) {
    const statusTexts = {
        'draft': 'Taslak',
        'in-progress': 'Devam Ediyor',
        'completed': 'Tamamlandı',
        'cancelled': 'İptal Edildi'
    };
    return statusTexts[status] || status;
}

function getCategoryName(category) {
    const categories = {
        'mutfak': 'Mutfak',
        'yatak': 'Yatak Odası',
        'oturma': 'Oturma Odası',
        'calisma': 'Çalışma Odası',
        'dekorasyon': 'Dekorasyon'
    };
    return categories[category] || category;
}

// Add CSS for portal
const portalStyles = `
    <style>
        .login-modal {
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
        
        .login-modal-content {
            background: white;
            border-radius: 15px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            position: relative;
        }
        
        .login-modal-content h2 {
            text-align: center;
            margin-bottom: 2rem;
            color: var(--primary-wood);
        }
        
        .form-options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .checkbox-label {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.9rem;
        }
        
        .forgot-password {
            color: var(--primary-wood);
            text-decoration: none;
            font-size: 0.9rem;
        }
        
        .register-link {
            text-align: center;
            margin-top: 1rem;
            font-size: 0.9rem;
        }
        
        .register-link a {
            color: var(--primary-wood);
            text-decoration: none;
        }
        
        .order-card {
            background: white;
            border-radius: 10px;
            padding: 1.5rem;
            margin-bottom: 1rem;
            border: 1px solid var(--border);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }
        
        .order-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border);
        }
        
        .order-items {
            margin-bottom: 1rem;
        }
        
        .order-item {
            display: flex;
            justify-content: space-between;
            padding: 0.5rem 0;
            color: var(--text-secondary);
        }
        
        .order-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1rem;
            border-top: 1px solid var(--border);
        }
        
        .order-actions {
            display: flex;
            gap: 0.5rem;
        }
        
        .design-card,
        .favorite-card {
            background: white;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
        }
        
        .design-card:hover,
        .favorite-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(139, 111, 71, 0.15);
        }
        
        .design-image,
        .favorite-image {
            position: relative;
            height: 200px;
            overflow: hidden;
        }
        
        .design-image img,
        .favorite-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .design-status {
            position: absolute;
            top: 1rem;
            right: 1rem;
        }
        
        .remove-favorite {
            position: absolute;
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
            background: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
        }
        
        .remove-favorite:hover {
            background: #e74c3c;
            color: white;
        }
        
        .design-info,
        .favorite-info {
            padding: 1rem;
        }
        
        .design-actions {
            display: flex;
            gap: 0.5rem;
            margin-top: 1rem;
        }
        
        .design-price,
        .favorite-price {
            margin: 0.5rem 0;
        }
        
        .order-date {
            font-size: 0.8rem;
            color: var(--text-light);
        }
        
        @media (max-width: 768px) {
            .order-header {
                flex-direction: column;
                align-items: flex-start;
                gap: 0.5rem;
            }
            
            .order-footer {
                flex-direction: column;
                gap: 1rem;
            }
            
            .design-actions,
            .order-actions {
                flex-direction: column;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', portalStyles);
