// Sample Product Data (now includes image paths)
const products = [
    { id: 1, name: "USB-C Charging Cable", category: "cables", price: 299, rating: 4.5, reviews: 128, stock: 45, image: "images/product1.svg", description: "High-quality USB-C charging cable with fast charging support. Compatible with all USB-C devices. 6ft length with durable braided nylon." },
    { id: 2, name: "Wireless Mouse", category: "chargers", price: 749, rating: 4.8, reviews: 342, stock: 32, image: "images/product2.svg", description: "Ergonomic wireless mouse with precision tracking. 2.4GHz connection, 18-month battery life. Perfect for work and gaming." },
    { id: 3, name: "Phone Screen Protector", category: "cases", price: 199, rating: 4.3, reviews: 215, stock: 150, image: "images/product3.svg", description: "Tempered glass screen protector with 9H hardness. Anti-fingerprint coating and easy installation. Pack of 2." },
    { id: 4, name: "Bluetooth Speaker", category: "audio", price: 1599, rating: 4.6, reviews: 287, stock: 28, image: "images/product4.svg", description: "Portable Bluetooth speaker with 360° sound. IPX7 waterproof rating, 12-hour battery life. Perfect for outdoor adventures." },
    { id: 5, name: "USB Hub Multi-Port", category: "cables", price: 899, rating: 4.4, reviews: 156, stock: 60, image: "images/product5.svg", description: "7-port USB 3.0 hub with individual switches. High-speed data transfer up to 5Gbps. Includes power adapter." },
    { id: 6, name: "Fast Charger 65W", category: "chargers", price: 1099, rating: 4.7, reviews: 423, stock: 18, image: "images/product6.svg", description: "65W fast charger compatible with multiple devices. Multiple protection systems. Compact design for travel." },
    { id: 7, name: "Laptop Stand", category: "cables", price: 1299, rating: 4.5, reviews: 198, stock: 40, image: "images/product7.svg", description: "Adjustable aluminum laptop stand. Supports laptops up to 17 inches. Ergonomic design reduces neck strain." },
    { id: 8, name: "Wireless Charging Pad", category: "chargers", price: 599, rating: 4.6, reviews: 304, stock: 75, image: "images/product8.svg", description: "10W wireless charging pad. Compatible with all Qi-enabled devices. LED indicator and non-slip surface." },
    { id: 9, name: "Phone Case - Silicone", category: "cases", price: 399, rating: 4.4, reviews: 567, stock: 200, image: "images/product9.svg", description: "Durable silicone phone case. Drop protection up to 6 feet. Available in multiple colors." },
    { id: 10, name: "Earbuds with Noise Cancellation", category: "audio", price: 2499, rating: 4.7, reviews: 891, stock: 15, image: "images/product10.svg", description: "Active noise cancellation earbuds with 24-hour battery. Touch controls and premium sound quality." },
    { id: 11, name: "HDMI Cable 4K", category: "cables", price: 499, rating: 4.5, reviews: 234, stock: 89, image: "images/product11.svg", description: "High-speed HDMI 2.1 cable. Supports 4K@120Hz and 8K@60Hz. 15ft length with gold-plated connectors." },
    { id: 12, name: "Portable Power Bank", category: "chargers", price: 1399, rating: 4.6, reviews: 612, stock: 25, image: "images/product12.svg", description: "20000mAh power bank with 65W fast charging. Multiple device support. Compact and lightweight design." }
];

// Shopping Cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeButtons = document.querySelectorAll('.close');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderProducts('all');
    setupEventListeners();
    loadCartFromStorage();
    updateCartCount();
    setupSearch();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    // Cart button
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });

    // Close modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
        if (e.target === productModal) productModal.classList.remove('active');
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    // Mobile menu links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Contact form
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    });

    // Contact form on contact page
    const contactFormPage = document.getElementById('contact-form');
    if (contactFormPage && contactFormPage.className.includes('contact-form-page')) {
        contactFormPage.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            e.target.reset();
        });
    }

    // Quantity controls in product modal
    document.getElementById('qty-decrease').addEventListener('click', () => {
        const qty = document.getElementById('quantity');
        if (qty.value > 1) qty.value--;
    });

    document.getElementById('qty-increase').addEventListener('click', () => {
        document.getElementById('quantity').value++;
    });

    // Add to cart button in modal
    document.getElementById('add-to-cart-btn').addEventListener('click', addToCartFromModal);
}

// Setup Search
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    const doSearch = (query) => {
        const q = (query || '').toLowerCase();
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(q) || 
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );

        productsGrid.innerHTML = filtered.length > 0 
            ? filtered.map(product => createProductCard(product)).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No products found</p>';
    };

    searchInput.addEventListener('input', (e) => doSearch(e.target.value));

    // search button (click) — triggers same search
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => doSearch(searchInput.value));
    }

    // Enter key to search
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            doSearch(searchInput.value);
        }
    });
}

// Render Products
function renderProducts(filter = 'all') {
    let filteredProducts = products;

    if (filter !== 'all') {
        filteredProducts = products.filter(p => p.category === filter);
    }

    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

// Render Featured Products (top 4 by rating, or first 4)
function renderFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;

    // Get top 4 products by rating or first 4
    const featured = products.slice(0, 4);
    
    featuredGrid.innerHTML = featured.map(product => `
        <div class="featured-card" data-product-id="${product.id}">
            <div class="featured-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h3>${product.name}</h3>
            <p class="featured-price">₱${product.price.toFixed(0)}</p>
            <p>${product.description.substring(0, 60)}...</p>
            <div class="featured-actions">
                <button class="featured-btn view-btn" onclick="openProductModal(${product.id})">Quick View</button>
                <button class="featured-btn add-btn" onclick="quickAddToCart(${product.id})">
                    <svg width="14" height="14" aria-hidden="true"><use href="assets/icons.svg#icon-cart-add"></use></svg>
                    Add
                </button>
            </div>
        </div>
    `).join('');
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image"><img src="${product.image}" alt="${product.name}" class="product-thumb"></div>
            <div class="product-details">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                <div class="product-price">₱${product.price.toFixed(0)}</div>
                <span class="product-stock ${product.stock < 20 ? 'low-stock' : ''}">
                    ${product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                </span>
                <p class="product-description">${product.description.substring(0, 80)}...</p>
                <div class="product-actions">
                    <button class="quick-view-btn" onclick="openProductModal(${product.id})">Quick View</button>
                    <button class="add-btn" onclick="quickAddToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''} aria-label="Add to cart">
                        <svg width="16" height="16" class="icon-svg" aria-hidden="true"><use href="assets/icons.svg#icon-cart-add"></use></svg>
                        <span style="margin-left:6px">Add</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Open Product Modal (Quick View)
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // set modal image src
    const modalImg = document.getElementById('modal-product-image');
    if (modalImg) {
        modalImg.src = product.image || '';
        modalImg.alt = product.name;
    }
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-category').textContent = product.category;
    document.getElementById('modal-product-rating').textContent = '⭐'.repeat(Math.floor(product.rating));
    document.getElementById('modal-product-reviews').textContent = `(${product.reviews} reviews)`;
    document.getElementById('modal-product-description').textContent = product.description;
    document.getElementById('modal-product-price').textContent = `₱${product.price.toFixed(0)}`;
    document.getElementById('modal-product-stock').textContent = 
        product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock';
    document.getElementById('modal-product-stock').classList.toggle('low-stock', product.stock < 20);
    
    document.getElementById('quantity').value = 1;
    document.getElementById('add-to-cart-btn').dataset.productId = productId;
    
    productModal.classList.add('active');
}

// Quick Add to Cart
function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    addToCart(productId, 1);
    showNotification(`${product.name} added to cart!`);
}

// Add to Cart from Modal
function addToCartFromModal() {
    const productId = parseInt(this.dataset.productId);
    const quantity = parseInt(document.getElementById('quantity').value);
    const product = products.find(p => p.id === productId);

    if (!product || product.stock === 0) {
        alert('Product is out of stock');
        return;
    }

    if (quantity > product.stock) {
        alert(`Only ${product.stock} items available`);
        return;
    }

    addToCart(productId, quantity);
    productModal.classList.remove('active');
    showNotification(`${product.name} added to cart!`);
}

// Add to Cart
function addToCart(productId, quantity = 1) {
    const existingItem = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image
            });
    }

    saveCartToStorage();
    updateCartCount();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    renderCart();
    updateCartCount();
}

// Update Cart Count
function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (!cartCount) return;
    if (total > 0) {
        cartCount.textContent = total;
        cartCount.classList.add('visible');
        cartCount.style.display = '';
    } else {
        cartCount.textContent = '';
        cartCount.classList.remove('visible');
        cartCount.style.display = 'none';
    }
}

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <img src="${item.image || ''}" alt="${item.name}" class="cart-thumb">
                <div>
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-qty">Quantity: ${item.quantity}</div>
                </div>
            </div>
            <div class="cart-item-price">₱${(item.price * item.quantity).toFixed(0)}</div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(0);
}

// Save Cart to LocalStorage
function saveCartToStorage() {
    localStorage.setItem('techCart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCartFromStorage() {
    const saved = localStorage.getItem('techCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
