// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to top button
const scrollTopBtn = document.createElement('a');
scrollTopBtn.href = '#';
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.email || !data.message) {
            showNotification('Lütfen zorunlu alanları doldurun.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Lütfen geçerli bir e-posta adresi girin.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Mesajınız gönderiliyor...', 'info');
        
        setTimeout(() => {
            showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
            contactForm.reset();
        }, 1500);
        
        // In a real application, you would send the data to a server here
        console.log('Form data:', data);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#4CAF50';
            break;
        case 'error':
            notification.style.background = '#f44336';
            break;
        case 'info':
            notification.style.background = '#2196F3';
            break;
        default:
            notification.style.background = '#333';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Gallery lightbox functionality
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const overlay = this.querySelector('.gallery-overlay');
        const title = overlay.querySelector('h3').textContent;
        const description = overlay.querySelector('p').textContent;
        
        createLightbox(img.src, title, description);
    });
});

function createLightbox(imageSrc, title, description) {
    // Create lightbox elements
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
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
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        text-align: center;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = `
        max-width: 100%;
        max-height: 70vh;
        border-radius: 10px;
        margin-bottom: 20px;
    `;
    
    const info = document.createElement('div');
    info.style.cssText = `
        color: white;
    `;
    
    const titleEl = document.createElement('h3');
    titleEl.textContent = title;
    titleEl.style.cssText = `
        font-size: 1.5rem;
        margin-bottom: 10px;
        color: #8B4513;
    `;
    
    const descEl = document.createElement('p');
    descEl.textContent = description;
    descEl.style.cssText = `
        font-size: 1rem;
        color: #ccc;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 40px;
        font-size: 2rem;
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;
    `;
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.color = '#8B4513';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.color = 'white';
    });
    
    // Assemble lightbox
    info.appendChild(titleEl);
    info.appendChild(descEl);
    content.appendChild(img);
    content.appendChild(info);
    lightbox.appendChild(closeBtn);
    lightbox.appendChild(content);
    document.body.appendChild(lightbox);
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
        content.style.transform = 'scale(1)';
    }, 10);
    
    // Close handlers
    const closeLightbox = () => {
        lightbox.style.opacity = '0';
        content.style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(lightbox);
        }, 300);
    };
    
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .stat');
    animatedElements.forEach(el => observer.observe(el));
});

// Header background on scroll
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});

// Service cards hover effect enhancement
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Form input focus effects
const formInputs = document.querySelectorAll('input, select, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Phone number formatting
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        let formattedValue = '';
        
        if (value.length > 0) {
            if (value.length <= 3) {
                formattedValue = value;
            } else if (value.length <= 6) {
                formattedValue = value.slice(0, 3) + ' ' + value.slice(3);
            } else if (value.length <= 10) {
                formattedValue = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
            } else {
                formattedValue = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
            }
        }
        
        e.target.value = formattedValue;
    });
}

// Service type tracking for analytics (placeholder)
function trackServiceSelection(serviceType) {
    // In a real application, this would send data to analytics service
    console.log('Service selected:', serviceType);
}

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// Testimonials Slider
const testimonialItems = document.querySelectorAll('.testimonial-item');
const prevBtn = document.querySelector('.testimonial-btn.prev');
const nextBtn = document.querySelector('.testimonial-btn.next');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialItems.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) {
            setTimeout(() => {
                item.classList.add('active');
            }, 50);
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
    showTestimonial(currentTestimonial);
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
    nextBtn.addEventListener('click', nextTestimonial);
}

// Auto-rotate testimonials
setInterval(nextTestimonial, 5000);

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    question.addEventListener('click', () => {
        // Close other FAQs
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current FAQ
        item.classList.toggle('active');
    });
});

// Appointment Form
const appointmentForm = document.getElementById('appointmentForm');
if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!data.name || !data.phone || !data.date || !data.time) {
            showNotification('Lütfen zorunlu alanları doldurun.', 'error');
            return;
        }
        
        // Phone validation
        const phoneRegex = /^[0-9\s]+$/;
        if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
            showNotification('Lütfen geçerli bir telefon numarası girin.', 'error');
            return;
        }
        
        // Date validation - not in the past
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showNotification('Lütfen gelecek bir tarih seçin.', 'error');
            return;
        }
        
        // Simulate submission
        showNotification('Randevu talebiniz gönderiliyor...', 'info');
        
        setTimeout(() => {
            showNotification('Randevunuz başarıyla alındı! En kısa sürede size dönüş yapacağız.', 'success');
            appointmentForm.reset();
        }, 1500);
        
        console.log('Appointment data:', data);
    });
}

// Price Calculator
const priceCalculator = document.getElementById('priceCalculator');
const priceDisplay = document.querySelector('.price');
const basePriceDisplay = document.getElementById('base-price');
const featuresPriceDisplay = document.getElementById('features-price');
const totalPriceDisplay = document.getElementById('total-price');

// Price base rates
const baseRates = {
    mutfak: 15000,
    yatak: 12000,
    tv: 4000,
    kapi: 3000,
    kitaplik: 5000,
    calisma: 6000
};

// Material multipliers
const materialMultipliers = {
    mdf: 1,
    ahsap: 2.5,
    lake: 1.8,
    laminate: 1.2
};

// Feature prices
const featurePrices = {
    led: 1500,
    cam: 800,
    soft: 1200,
    ray: 1000
};

function calculatePrice() {
    const product = document.getElementById('calc-product').value;
    const width = parseInt(document.getElementById('calc-width').value) || 0;
    const height = parseInt(document.getElementById('calc-height').value) || 0;
    const material = document.getElementById('calc-material').value;
    
    if (!product || !width || !height || !material) {
        return 0;
    }
    
    // Calculate base price
    let basePrice = baseRates[product];
    
    // Adjust for size (standard size is 200x240)
    const sizeMultiplier = (width * height) / (200 * 240);
    basePrice = basePrice * sizeMultiplier;
    
    // Apply material multiplier
    basePrice = basePrice * materialMultipliers[material];
    
    // Add features
    let featuresPrice = 0;
    const checkedFeatures = document.querySelectorAll('input[name="features"]:checked');
    checkedFeatures.forEach(feature => {
        featuresPrice += featurePrices[feature.value];
    });
    
    const totalPrice = Math.round(basePrice + featuresPrice);
    
    return {
        base: Math.round(basePrice),
        features: featuresPrice,
        total: totalPrice
    };
}

function updatePriceDisplay() {
    const prices = calculatePrice();
    
    if (prices.total === 0) {
        priceDisplay.textContent = '₺0';
        basePriceDisplay.textContent = '₺0';
        featuresPriceDisplay.textContent = '₺0';
        totalPriceDisplay.textContent = '₺0';
        return;
    }
    
    // Animate price change
    animateValue(priceDisplay, parseInt(priceDisplay.textContent.replace(/[^0-9]/g, '')) || 0, prices.total, 1000);
    animateValue(basePriceDisplay, parseInt(basePriceDisplay.textContent.replace(/[^0-9]/g, '')) || 0, prices.base, 1000);
    animateValue(featuresPriceDisplay, parseInt(featuresPriceDisplay.textContent.replace(/[^0-9]/g, '')) || 0, prices.features, 1000);
    animateValue(totalPriceDisplay, parseInt(totalPriceDisplay.textContent.replace(/[^0-9]/g, '')) || 0, prices.total, 1000);
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            element.textContent = `₺${end.toLocaleString('tr-TR')}`;
            clearInterval(timer);
        } else {
            element.textContent = `₺${Math.round(current).toLocaleString('tr-TR')}`;
        }
    }, 16);
}

if (priceCalculator) {
    // Add event listeners for real-time calculation
    const calcInputs = priceCalculator.querySelectorAll('input, select');
    calcInputs.forEach(input => {
        input.addEventListener('change', updatePriceDisplay);
        input.addEventListener('input', updatePriceDisplay);
    });
    
    priceCalculator.addEventListener('submit', function(e) {
        e.preventDefault();
        updatePriceDisplay();
        
        const prices = calculatePrice();
        if (prices.total > 0) {
            showNotification('Fiyat hesaplandı! Detaylı teklif için randevu alabilirsiniz.', 'success');
        } else {
            showNotification('Lütfen tüm alanları doldurun.', 'error');
        }
    });
}

// Enhanced scroll animations
const enhancedObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const enhancedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Add specific animations for different elements
            if (entry.target.classList.contains('service-card')) {
                entry.target.style.animation = 'slideInLeft 0.6s ease-out';
            } else if (entry.target.classList.contains('gallery-item')) {
                entry.target.style.animation = 'slideInRight 0.6s ease-out';
            } else if (entry.target.classList.contains('stat')) {
                entry.target.style.animation = 'pulse 2s infinite';
            }
            
            enhancedObserver.unobserve(entry.target);
        }
    });
}, enhancedObserverOptions);

// Enhanced parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && heroContent && heroImage) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Social media sharing
function shareOnSocial(platform, title, text, url) {
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}

// Add share buttons to blog cards
document.addEventListener('DOMContentLoaded', () => {
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const shareBtn = document.createElement('div');
        shareBtn.className = 'blog-share';
        shareBtn.innerHTML = `
            <button class="share-btn" onclick="toggleShare(this)">
                <i class="fas fa-share-alt"></i>
            </button>
            <div class="share-options" style="display: none;">
                <button onclick="shareOnSocial('facebook', 'Blog Yazısı', 'İlginç bir blog yazısı', window.location.href)"><i class="fab fa-facebook"></i></button>
                <button onclick="shareOnSocial('twitter', 'Blog Yazısı', 'İlginç bir blog yazısı', window.location.href)"><i class="fab fa-twitter"></i></button>
                <button onclick="shareOnSocial('whatsapp', 'Blog Yazısı', 'İlginç bir blog yazısı', window.location.href)"><i class="fab fa-whatsapp"></i></button>
            </div>
        `;
        
        const blogContent = card.querySelector('.blog-content');
        if (blogContent) {
            blogContent.appendChild(shareBtn);
        }
    });
});

function toggleShare(btn) {
    const shareOptions = btn.nextElementSibling;
    const isVisible = shareOptions.style.display !== 'none';
    
    // Hide all other share options
    document.querySelectorAll('.share-options').forEach(options => {
        options.style.display = 'none';
    });
    
    // Toggle current share options
    shareOptions.style.display = isVisible ? 'none' : 'flex';
}

// Live chat widget (placeholder)
function createLiveChat() {
    const chatWidget = document.createElement('div');
    chatWidget.id = 'live-chat';
    chatWidget.innerHTML = `
        <div class="chat-bubble" onclick="toggleChat()">
            <i class="fas fa-comments"></i>
            <span>Canlı Destek</span>
        </div>
        <div class="chat-window" style="display: none;">
            <div class="chat-header">
                <h4>Canlı Destek</h4>
                <button onclick="toggleChat()"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages">
                <div class="message bot">
                    Merhaba! Size nasıl yardımcı olabilirim?
                </div>
            </div>
            <div class="chat-input">
                <input type="text" placeholder="Mesajınızı yazın..." onkeypress="handleChatInput(event)">
                <button onclick="sendChatMessage()"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    
    document.body.appendChild(chatWidget);
}

function toggleChat() {
    const chatWindow = document.querySelector('.chat-window');
    const chatBubble = document.querySelector('.chat-bubble');
    
    if (chatWindow.style.display === 'none') {
        chatWindow.style.display = 'flex';
        chatBubble.style.display = 'none';
    } else {
        chatWindow.style.display = 'none';
        chatBubble.style.display = 'flex';
    }
}

function sendChatMessage() {
    const input = document.querySelector('.chat-input input');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const responses = [
                'Size nasıl yardımcı olabilirim?',
                'Teklif almak için randevu bölümümüzü kullanabilirsiniz.',
                'Hizmetlerimiz hakkında bilgi almak için hizmetler bölümünü ziyaret edin.',
                'İletişim bilgilerimizden bize ulaşabilirsiniz.'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addChatMessage(randomResponse, 'bot');
        }, 1000);
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(message, sender) {
    const messagesContainer = document.querySelector('.chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = message;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Initialize live chat
document.addEventListener('DOMContentLoaded', () => {
    createLiveChat();
});

// Add CSS for live chat
const chatStyles = `
    <style>
        #live-chat {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
        }
        
        .chat-bubble {
            background: #8B4513;
            color: white;
            padding: 15px 20px;
            border-radius: 50px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 5px 15px rgba(139, 69, 19, 0.3);
            transition: all 0.3s ease;
        }
        
        .chat-bubble:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(139, 69, 19, 0.4);
        }
        
        .chat-window {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 350px;
            height: 500px;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            display: flex;
            flex-direction: column;
            z-index: 9999;
        }
        
        .chat-header {
            background: #8B4513;
            color: white;
            padding: 15px;
            border-radius: 15px 15px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .chat-header button {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 1.2rem;
        }
        
        .chat-messages {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        .message {
            padding: 10px 15px;
            border-radius: 15px;
            max-width: 80%;
            word-wrap: break-word;
        }
        
        .message.user {
            background: #8B4513;
            color: white;
            align-self: flex-end;
        }
        
        .message.bot {
            background: #f8f9fa;
            color: #333;
            align-self: flex-start;
        }
        
        .chat-input {
            padding: 15px;
            border-top: 1px solid #eee;
            display: flex;
            gap: 10px;
        }
        
        .chat-input input {
            flex: 1;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 25px;
            outline: none;
        }
        
        .chat-input button {
            background: #8B4513;
            color: white;
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .blog-share {
            position: absolute;
            top: 1rem;
            right: 1rem;
        }
        
        .share-btn {
            background: #8B4513;
            color: white;
            border: none;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .share-btn:hover {
            background: #6B3410;
            transform: scale(1.1);
        }
        
        .share-options {
            position: absolute;
            top: 40px;
            right: 0;
            background: white;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            display: flex;
            gap: 5px;
            padding: 5px;
        }
        
        .share-options button {
            background: none;
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .share-options button:hover {
            background: #f8f9fa;
            transform: scale(1.1);
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', chatStyles);

function initializeTooltips() {
    // Simple tooltip implementation
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: #333;
                color: white;
                padding: 5px 10px;
                border-radius: 3px;
                font-size: 0.8rem;
                z-index: 10000;
                pointer-events: none;
                white-space: nowrap;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                document.body.removeChild(this.tooltip);
                this.tooltip = null;
            }
        });
    });
}
