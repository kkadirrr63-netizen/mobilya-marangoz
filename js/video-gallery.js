// Video Gallery Functionality

let currentVideo = null;
let videoModal = null;
let currentCategory = 'all';

// Video data
const videos = [
    {
        id: 1,
        title: 'Mutfak Dolabı Üretimi',
        category: 'production',
        duration: '3:45',
        thumbnail: 'images/video-thumb1.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Modern mutfak dolaplarımızın üretim süreci'
    },
    {
        id: 2,
        title: 'Showroom Turu',
        category: 'showroom',
        duration: '5:20',
        thumbnail: 'images/video-thumb2.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Modern showroomumuzun tam turu'
    },
    {
        id: 3,
        title: 'Müşteri Görüşleri',
        category: 'testimonials',
        duration: '2:30',
        thumbnail: 'images/video-thumb3.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Müşterilerimizin memnuniyeti'
    },
    {
        id: 4,
        title: 'Mobilya Bakım Tüyoları',
        category: 'tutorials',
        duration: '4:15',
        thumbnail: 'images/video-thumb4.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Mobilyalarınızın bakımı için ipuçları'
    },
    {
        id: 5,
        title: 'Ahşap İşleme Teknikleri',
        category: 'production',
        duration: '6:10',
        thumbnail: 'images/video-thumb5.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Profesyonel ahşap işleme yöntemleri'
    },
    {
        id: 6,
        title: '3D Tasarım Süreci',
        category: 'tutorials',
        duration: '3:20',
        thumbnail: 'images/video-thumb6.jpg',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: '3D mobilya tasarımı nasıl yapılır'
    }
];

// Initialize video gallery
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('video-gallery')) {
        initializeVideoGallery();
        setupVideoCategories();
        renderVideos();
    }
});

function initializeVideoGallery() {
    // Add video modal to body
    createVideoModal();
    
    // Add keyboard controls
    document.addEventListener('keydown', handleVideoKeyboard);
}

function createVideoModal() {
    videoModal = document.createElement('div');
    videoModal.id = 'video-modal';
    videoModal.className = 'video-modal';
    videoModal.innerHTML = `
        <div class="video-modal-content">
            <button class="video-modal-close">&times;</button>
            <div class="video-player">
                <iframe id="video-iframe" src="" frameborder="0" allowfullscreen></iframe>
            </div>
            <div class="video-info">
                <h3 id="video-title"></h3>
                <p id="video-description"></p>
                <div class="video-meta">
                    <span class="video-category"></span>
                    <span class="video-duration"></span>
                </div>
                <div class="video-actions">
                    <button class="btn btn-secondary" onclick="shareVideo()">
                        <i class="fas fa-share"></i> Paylaş
                    </button>
                    <button class="btn btn-primary" onclick="addToFavorites()">
                        <i class="fas fa-heart"></i> Favorilere Ekle
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(videoModal);
    
    // Add event listeners
    videoModal.querySelector('.video-modal-close').addEventListener('click', closeVideoModal);
    
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
}

function setupVideoCategories() {
    const categoryButtons = document.querySelectorAll('.video-cat-btn');
    
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            filterVideos(category);
            
            // Update active state
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function filterVideos(category) {
    currentCategory = category;
    renderVideos();
}

function renderVideos() {
    const videoGrid = document.querySelector('.video-grid');
    if (!videoGrid) return;
    
    const filteredVideos = currentCategory === 'all' 
        ? videos 
        : videos.filter(video => video.category === currentCategory);
    
    const videosHTML = filteredVideos.map(video => `
        <div class="video-item" data-category="${video.category}" data-video-id="${video.id}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
                <div class="video-play-btn" onclick="playVideo(${video.id})">
                    <i class="fas fa-play"></i>
                </div>
                <div class="video-duration-badge">${video.duration}</div>
            </div>
            <div class="video-info">
                <h4>${video.title}</h4>
                <p>${video.description}</p>
                <div class="video-meta">
                    <span class="video-category">${getCategoryName(video.category)}</span>
                    <span class="video-duration">${video.duration}</span>
                </div>
                <div class="video-actions">
                    <button class="action-btn" onclick="shareVideo(${video.id})" title="Paylaş">
                        <i class="fas fa-share"></i>
                    </button>
                    <button class="action-btn" onclick="addToFavorites(${video.id})" title="Favorilere Ekle">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    videoGrid.innerHTML = videosHTML;
    
    // Add hover effects
    videoGrid.querySelectorAll('.video-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px)';
            item.style.boxShadow = '0 15px 40px rgba(139, 111, 71, 0.2)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
}

function getCategoryName(category) {
    const categoryNames = {
        'production': 'Üretim Süreci',
        'showroom': 'Showroom',
        'testimonials': 'Müşteri Yorumları',
        'tutorials': 'Nasıl Yapılır'
    };
    return categoryNames[category] || category;
}

function playVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;
    
    currentVideo = video;
    
    // Update modal content
    document.getElementById('video-iframe').src = video.videoUrl;
    document.getElementById('video-title').textContent = video.title;
    document.getElementById('video-description').textContent = video.description;
    document.querySelector('.video-modal .video-category').textContent = getCategoryName(video.category);
    document.querySelector('.video-modal .video-duration').textContent = video.duration;
    
    // Show modal
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Track video view
    trackVideoView(videoId);
}

function closeVideoModal() {
    if (videoModal) {
        // Stop video
        const iframe = document.getElementById('video-iframe');
        if (iframe) {
            iframe.src = '';
        }
        
        // Hide modal
        videoModal.style.display = 'none';
        document.body.style.overflow = '';
        
        currentVideo = null;
    }
}

function handleVideoKeyboard(e) {
    if (!videoModal || videoModal.style.display !== 'flex') return;
    
    switch(e.key) {
        case 'Escape':
            closeVideoModal();
            break;
        case ' ':
            e.preventDefault();
            toggleVideoPlay();
            break;
        case 'ArrowLeft':
            seekVideo(-10);
            break;
        case 'ArrowRight':
            seekVideo(10);
            break;
    }
}

function toggleVideoPlay() {
    // This would require YouTube API integration
    showNotification('Video kontrolü (YouTube API gerekli)', 'info');
}

function seekVideo(seconds) {
    // This would require YouTube API integration
    showNotification(`Video sarma: ${seconds}s (YouTube API gerekli)`, 'info');
}

function shareVideo(videoId = null) {
    const video = videoId ? videos.find(v => v.id === videoId) : currentVideo;
    if (!video) return;
    
    const shareUrl = `${window.location.origin}${window.location.pathname}#video-${video.id}`;
    
    if (navigator.share) {
        navigator.share({
            title: video.title,
            text: video.description,
            url: shareUrl
        }).catch(err => {
            console.log('Share failed:', err);
            copyShareLink(shareUrl);
        });
    } else {
        copyShareLink(shareUrl);
    }
}

function copyShareLink(url) {
    // Create temporary input to copy URL
    const input = document.createElement('input');
    input.value = url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    
    showNotification('Video linki kopyalandı!', 'success');
}

function addToFavorites(videoId = null) {
    const video = videoId ? videos.find(v => v.id === videoId) : currentVideo;
    if (!video) return;
    
    // Get favorites from localStorage
    let favorites = JSON.parse(localStorage.getItem('videoFavorites') || '[]');
    
    if (!favorites.includes(video.id)) {
        favorites.push(video.id);
        localStorage.setItem('videoFavorites', JSON.stringify(favorites));
        showNotification('Video favorilere eklendi!', 'success');
    } else {
        showNotification('Video zaten favorilerde', 'info');
    }
}

function trackVideoView(videoId) {
    // Track video analytics
    const views = JSON.parse(localStorage.getItem('videoViews') || '{}');
    views[videoId] = (views[videoId] || 0) + 1;
    localStorage.setItem('videoViews', JSON.stringify(views));
    
    console.log(`Video ${videoId} viewed ${views[videoId]} times`);
}

// Video playlist functionality
function createPlaylist() {
    const modal = document.createElement('div');
    modal.className = 'playlist-modal';
    modal.innerHTML = `
        <div class="playlist-modal-content">
            <button class="modal-close">&times;</button>
            <h3>Oynatma Listesi Oluştur</h3>
            <div class="playlist-videos">
                ${videos.map(video => `
                    <div class="playlist-video-item">
                        <input type="checkbox" id="playlist-video-${video.id}" value="${video.id}">
                        <label for="playlist-video-${video.id}">
                            <img src="${video.thumbnail}" alt="${video.title}">
                            <div class="playlist-video-info">
                                <h4>${video.title}</h4>
                                <p>${video.duration}</p>
                            </div>
                        </label>
                    </div>
                `).join('')}
            </div>
            <div class="playlist-actions">
                <input type="text" id="playlist-name" placeholder="Oynatma listesi adı">
                <button class="btn btn-primary" onclick="savePlaylist()">Kaydet</button>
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
}

function savePlaylist() {
    const playlistName = document.getElementById('playlist-name').value;
    const selectedVideos = Array.from(document.querySelectorAll('.playlist-video-item input:checked'))
        .map(input => parseInt(input.value));
    
    if (!playlistName || selectedVideos.length === 0) {
        showNotification('Lütfen liste adı ve en az bir video seçin', 'error');
        return;
    }
    
    const playlist = {
        id: Date.now(),
        name: playlistName,
        videos: selectedVideos,
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const playlists = JSON.parse(localStorage.getItem('videoPlaylists') || '[]');
    playlists.push(playlist);
    localStorage.setItem('videoPlaylists', JSON.stringify(playlists));
    
    // Close modal
    document.querySelector('.playlist-modal').remove();
    
    showNotification(`"${playlistName}" oynatma listesi oluşturuldu!`, 'success');
}

// Video search functionality
function setupVideoSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Video ara...';
    searchInput.className = 'video-search-input';
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        searchVideos(searchTerm);
    });
    
    // Add to video gallery
    const videoGallery = document.getElementById('video-gallery');
    if (videoGallery) {
        const container = videoGallery.querySelector('.container');
        container.insertBefore(searchInput, container.querySelector('.video-categories'));
    }
}

function searchVideos(searchTerm) {
    const videoItems = document.querySelectorAll('.video-item');
    
    videoItems.forEach(item => {
        const title = item.querySelector('h4').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Video analytics
function getVideoStats() {
    const views = JSON.parse(localStorage.getItem('videoViews') || '{}');
    const favorites = JSON.parse(localStorage.getItem('videoFavorites') || '[]');
    
    return {
        totalViews: Object.values(views).reduce((sum, count) => sum + count, 0),
        totalFavorites: favorites.length,
        mostViewed: getMostViewedVideo(views),
        recentlyViewed: getRecentlyViewedVideos()
    };
}

function getMostViewedVideo(views) {
    let maxViews = 0;
    let mostViewedId = null;
    
    for (const [videoId, viewCount] of Object.entries(views)) {
        if (viewCount > maxViews) {
            maxViews = viewCount;
            mostViewedId = parseInt(videoId);
        }
    }
    
    return videos.find(v => v.id === mostViewedId);
}

function getRecentlyViewedVideos() {
    const views = JSON.parse(localStorage.getItem('videoViews') || '{}');
    const viewTimes = JSON.parse(localStorage.getItem('videoViewTimes') || '{}');
    
    // Sort by most recent view time
    const sortedVideos = Object.entries(viewTimes)
        .sort(([,a], [,b]) => new Date(b) - new Date(a))
        .slice(0, 5)
        .map(([videoId]) => parseInt(videoId));
    
    return videos.filter(v => sortedVideos.includes(v.id));
}

// Lazy loading for videos
function setupLazyLoading() {
    const videoItems = document.querySelectorAll('.video-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target.querySelector('.video-thumbnail img');
                if (img && img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(entry.target);
                }
            }
        });
    });
    
    videoItems.forEach(item => observer.observe(item));
}

function showNotification(message, type = 'info') {
    // Reuse notification function from main script
    if (window.showNotification) {
        window.showNotification(message, type);
    } else {
        console.log(`${type}: ${message}`);
    }
}

// Add CSS for video gallery
const videoGalleryStyles = `
    <style>
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        
        .video-modal-content {
            background: white;
            border-radius: 15px;
            max-width: 900px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            display: flex;
            flex-direction: column;
        }
        
        .video-modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-secondary);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1;
        }
        
        .video-player {
            position: relative;
            padding-bottom: 56.25%; /* 16:9 aspect ratio */
            height: 0;
            overflow: hidden;
            border-radius: 15px 15px 0 0;
        }
        
        .video-player iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: none;
        }
        
        .video-info {
            padding: 2rem;
        }
        
        .video-info h3 {
            margin-bottom: 1rem;
            color: var(--text-primary);
        }
        
        .video-info p {
            color: var(--text-secondary);
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        
        .video-meta {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        
        .video-category {
            background: var(--gradient-light);
            color: var(--primary-wood);
            padding: 0.3rem 0.8rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: 500;
        }
        
        .video-duration {
            color: var(--text-light);
            font-size: 0.9rem;
        }
        
        .video-actions {
            display: flex;
            gap: 1rem;
        }
        
        .video-duration-badge {
            position: absolute;
            bottom: 0.5rem;
            right: 0.5rem;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            font-size: 0.8rem;
            font-weight: 500;
        }
        
        .playlist-modal {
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
        
        .playlist-modal-content {
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            padding: 2rem;
        }
        
        .playlist-videos {
            max-height: 400px;
            overflow-y: auto;
            margin: 1.5rem 0;
        }
        
        .playlist-video-item {
            display: flex;
            align-items: center;
            padding: 0.5rem;
            border-bottom: 1px solid var(--border);
        }
        
        .playlist-video-item input[type="checkbox"] {
            margin-right: 1rem;
        }
        
        .playlist-video-item label {
            display: flex;
            align-items: center;
            gap: 1rem;
            cursor: pointer;
            flex: 1;
        }
        
        .playlist-video-item img {
            width: 60px;
            height: 40px;
            object-fit: cover;
            border-radius: 6px;
        }
        
        .playlist-video-info h4 {
            font-size: 0.9rem;
            color: var(--text-primary);
            margin-bottom: 0.2rem;
        }
        
        .playlist-video-info p {
            font-size: 0.8rem;
            color: var(--text-light);
            margin: 0;
        }
        
        .playlist-actions {
            display: flex;
            gap: 1rem;
            align-items: center;
        }
        
        .playlist-actions input {
            flex: 1;
            padding: 0.8rem;
            border: 1px solid var(--border);
            border-radius: 8px;
        }
        
        .video-search-input {
            width: 100%;
            padding: 1rem;
            border: 2px solid var(--border);
            border-radius: 8px;
            font-size: 1rem;
            margin-bottom: 1rem;
        }
        
        .video-search-input:focus {
            outline: none;
            border-color: var(--primary-wood);
        }
        
        @media (max-width: 768px) {
            .video-modal-content {
                width: 95%;
                max-height: 95vh;
            }
            
            .video-info {
                padding: 1.5rem;
            }
            
            .video-actions {
                flex-direction: column;
            }
            
            .playlist-modal-content {
                padding: 1rem;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', videoGalleryStyles);
