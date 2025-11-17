// Main JavaScript for ComicVerse Hub
// Handles carousel, filtering, cart functionality, and page-specific logic

// ===== UTILITY FUNCTIONS =====
function formatPrice(price) {
    return `₹${price.toFixed(2)}`;
}

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// ===== CART MANAGEMENT =====
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const savedCart = localStorage.getItem('comicverse_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('comicverse_cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    addToCart(comic) {
        const existingItem = this.cart.find(item => item.id === comic.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...comic, quantity: 1 });
        }
        this.saveCart();
        this.showNotification(`${comic.title} added to cart!`);
    }

    removeFromCart(comicId) {
        this.cart = this.cart.filter(item => item.id !== comicId);
        this.saveCart();
    }

    updateQuantity(comicId, change) {
        const item = this.cart.find(item => item.id === comicId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(comicId);
            } else {
                this.saveCart();
            }
        }
    }

    getTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartCount() {
        const count = this.cart.reduce((total, item) => total + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(el => {
            el.textContent = count;
        });
    }

    showNotification(message) {
        // Simple notification (could be enhanced with a toast library)
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #e63946;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 16px rgba(0,0,0,0.4);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

const cartManager = new CartManager();

// ===== CAROUSEL FUNCTIONALITY =====
class Carousel {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.carousel-slide');
        this.totalSlides = this.slides.length;
        
        if (this.totalSlides === 0) return;
        
        this.init();
    }

    init() {
        // Create dots
        const dotsContainer = document.querySelector('.carousel-dots');
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('span');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => this.goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        // Add button event listeners
        document.querySelector('.carousel-btn.prev')?.addEventListener('click', () => this.prevSlide());
        document.querySelector('.carousel-btn.next')?.addEventListener('click', () => this.nextSlide());

        // Auto-advance
        this.startAutoPlay();
    }

    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        document.querySelectorAll('.dot')[this.currentSlide].classList.remove('active');
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        document.querySelectorAll('.dot')[this.currentSlide].classList.add('active');
    }

    nextSlide() {
        this.goToSlide((this.currentSlide + 1) % this.totalSlides);
    }

    prevSlide() {
        this.goToSlide((this.currentSlide - 1 + this.totalSlides) % this.totalSlides);
    }

    startAutoPlay() {
        setInterval(() => this.nextSlide(), 5000);
    }
}

// ===== COMIC CARD CREATION =====
function createComicCard(comic) {
    const card = document.createElement('a');
    card.href = `comic-detail.html?id=${comic.id}`;
    card.className = 'comic-card';
    
    card.innerHTML = `
    <img 
        src="${comic.coverImage}" 
        alt="${comic.title}" 
        class="comic-cover"
        loading="lazy"
        onerror="this.onerror=null;this.src='not-loaded-books.jpg';"
    >
    <div class="comic-info">
        ${comic.isNew ? '<span class="comic-badge">New</span>' : ''}
        <h3 class="comic-title">${comic.title}</h3>
        <p class="comic-publisher">${comic.publisher}</p>
        <p class="comic-price">${formatPrice(comic.price)}</p>
    </div>
`;

    
    return card;
}

// ===== PAGE-SPECIFIC LOGIC =====

// HOMEPAGE
function initHomepage() {
    new Carousel();
    
    // Load New Releases
    const newReleases = comicsData.filter(comic => comic.isNew).slice(0, 4);
    const newReleasesContainer = document.getElementById('new-releases');
    if (newReleasesContainer) {
        newReleases.forEach(comic => {
            newReleasesContainer.appendChild(createComicCard(comic));
        });
    }
    
    // Load Popular Series
    const popularSeries = comicsData.filter(comic => comic.isPopular).slice(3,7);
    const popularContainer = document.getElementById('popular-series');
    if (popularContainer) {
        popularSeries.forEach(comic => {
            popularContainer.appendChild(createComicCard(comic));
        });
    }
}

// BROWSE PAGE
function initBrowsePage() {
    const browseGrid = document.getElementById('browse-grid');
    if (!browseGrid) return;
    
    let filteredComics = [...comicsData];
    
    // Check for URL parameters
    const publisherParam = getQueryParam('publisher');
    if (publisherParam) {
        document.getElementById('filter-publisher').value = publisherParam;
    }
    
    function applyFiltersAndSort() {
        const publisher = document.getElementById('filter-publisher').value;
        const genre = document.getElementById('filter-genre').value;
        const character = document.getElementById('filter-character').value;
        const sortBy = document.getElementById('sort-by').value;
        
        // Filter
        filteredComics = comicsData.filter(comic => {
            const matchPublisher = publisher === 'all' || comic.publisher === publisher;
            const matchGenre = genre === 'all' || comic.genre === genre;
            const matchCharacter = character === 'all' || comic.character === character;
            return matchPublisher && matchGenre && matchCharacter;
        });
        
        // Sort
        filteredComics.sort((a, b) => {
            switch(sortBy) {
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'title-desc':
                    return b.title.localeCompare(a.title);
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'date-desc':
                    return new Date(b.releaseDate) - new Date(a.releaseDate);
                case 'date-asc':
                    return new Date(a.releaseDate) - new Date(b.releaseDate);
                default:
                    return 0;
            }
        });
        
        // Update display
        browseGrid.innerHTML = '';
        const noResults = document.getElementById('no-results');
        
        if (filteredComics.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
            filteredComics.forEach(comic => {
                browseGrid.appendChild(createComicCard(comic));
            });
        }
        
        // Update results count
        document.getElementById('results-count').textContent = 
            `Showing ${filteredComics.length} of ${comicsData.length} comics`;
    }
    
    // Add event listeners
    document.getElementById('filter-publisher').addEventListener('change', applyFiltersAndSort);
    document.getElementById('filter-genre').addEventListener('change', applyFiltersAndSort);
    document.getElementById('filter-character').addEventListener('change', applyFiltersAndSort);
    document.getElementById('sort-by').addEventListener('change', applyFiltersAndSort);
    
    // Initial load
    applyFiltersAndSort();
}

// COMIC DETAIL PAGE
function initDetailPage() {
    const comicId = getQueryParam('id');
    const comicDetailContainer = document.getElementById('comic-detail');
    const notFoundContainer = document.getElementById('comic-not-found');
    
    if (!comicDetailContainer) return;
    
    const comic = comicsData.find(c => c.id === comicId);
    
    if (!comic) {
        comicDetailContainer.style.display = 'none';
        notFoundContainer.style.display = 'block';
        return;
    }
    
    // Update page title
    document.getElementById('page-title').textContent = `${comic.title} - ComicVerse Hub`;
    
    comicDetailContainer.innerHTML = `
        <div class="comic-detail-image">
            <img src="${comic.coverImage}" alt="${comic.title}" class="comic-detail-cover">
        </div>
        <div class="comic-detail-info">
            <h1>${comic.title}</h1>
            
            <div class="comic-meta">
                <div class="meta-item">
                    <span class="meta-label">Publisher</span>
                    <span class="meta-value">${comic.publisher}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Genre</span>
                    <span class="meta-value">${comic.genre}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Pages</span>
                    <span class="meta-value">${comic.pages}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Release Date</span>
                    <span class="meta-value">${new Date(comic.releaseDate).toLocaleDateString()}</span>
                </div>
            </div>
            
            <div class="comic-synopsis">
                <h2>Synopsis</h2>
                <p>${comic.synopsis}</p>
            </div>
            
            <div class="comic-creators">
                <h3>Creative Team</h3>
                <div class="creator-list">
                    <div class="creator-item">
                        <span>Writer:</span>
                        <strong>${comic.creators.writer}</strong>
                    </div>
                    <div class="creator-item">
                        <span>Artist:</span>
                        <strong>${comic.creators.artist}</strong>
                    </div>
                    <div class="creator-item">
                        <span>Colorist:</span>
                        <strong>${comic.creators.colorist}</strong>
                    </div>
                </div>
            </div>
            
            <div class="comic-price-section">
                <span class="detail-price">${formatPrice(comic.price)}</span>
                <button class="btn btn-primary" onclick="cartManager.addToCart(comicsData.find(c => c.id === '${comic.id}'))">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// CART PAGE
function initCartPage() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartItemsContainer) return;
    
    function renderCart() {
        cartItemsContainer.innerHTML = '';
        
        if (cartManager.cart.length === 0) {
            cartItemsContainer.style.display = 'none';
            emptyCart.style.display = 'block';
            document.querySelector('.cart-summary').style.display = 'none';
            return;
        }
        
        cartItemsContainer.style.display = 'flex';
        emptyCart.style.display = 'none';
        document.querySelector('.cart-summary').style.display = 'block';
        
        cartManager.cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
    <img 
        src="${item.coverImage}" 
        alt="${item.title}" 
        class="cart-item-image"
        onerror="this.onerror=null;this.src='images/not-loaded-books.jpg';"
    >
    <div class="cart-item-details">
        <h3 class="cart-item-title">${item.title}</h3>
        <p class="cart-item-publisher">${item.publisher}</p>
        <div class="cart-item-controls">
            <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', -1)">-</button>
            <span class="quantity-display">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
    </div>
    <div class="cart-item-actions">
        <span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
    </div>
`;

            cartItemsContainer.appendChild(cartItem);
        });
        
        updateCartSummary();
    }
    
    function updateCartSummary() {
        const subtotal = cartManager.getTotal();
        const tax = subtotal * 0.1;
        const total = subtotal + tax;
        
        document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
        document.getElementById('cart-tax').textContent = formatPrice(tax);
        document.getElementById('cart-total').textContent = formatPrice(total);
    }
    
    // Expose functions globally for inline handlers
    window.updateCartQuantity = function(comicId, change) {
        cartManager.updateQuantity(comicId, change);
        renderCart();
    };
    
    window.removeFromCart = function(comicId) {
        cartManager.removeFromCart(comicId);
        renderCart();
    };
    
    // Checkout functionality
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        const modal = document.getElementById('checkout-modal');
        const total = cartManager.getTotal() * 1.1;
        const itemCount = cartManager.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        document.getElementById('modal-total').textContent = formatPrice(total);
        document.getElementById('modal-items').textContent = itemCount;
        
        modal.classList.add('show');
    });
    
    document.getElementById('close-modal')?.addEventListener('click', () => {
        const modal = document.getElementById('checkout-modal');
        modal.classList.remove('show');
        cartManager.clearCart();
        renderCart();
    });
    
    renderCart();
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    switch(page) {
        case 'index.html':
        case '':
            initHomepage();
            break;
        case 'browse.html':
            initBrowsePage();
            break;
        case 'comic-detail.html':
            initDetailPage();
            break;
        case 'cart.html':
            initCartPage();
            break;
    }
});