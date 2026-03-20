// Product Data
const products = [
    { id: 1, name: "Embroidered Silk Kurta", category: "women", subcategory: "ethnic", price: 3499, originalPrice: 4999, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400", rating: 4.5, sizes: ["S", "M", "L", "XL"], color: "Gold", brand: "Nithaliram", stock: 15 },
    { id: 2, name: "Men's Linen Shirt", category: "men", subcategory: "western", price: 1999, originalPrice: 2999, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", rating: 4.3, sizes: ["S", "M", "L", "XL"], color: "White", brand: "Nithaliram", stock: 25 },
    { id: 3, name: "Kids Party Wear Set", category: "kids", subcategory: "ethnic", price: 1599, originalPrice: 2499, image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400", rating: 4.7, sizes: ["2-3Y", "4-5Y", "6-7Y"], color: "Blue", brand: "MiniNithali", stock: 20 },
    { id: 4, name: "Banarasi Silk Saree", category: "women", subcategory: "ethnic", price: 8999, originalPrice: 12999, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400", rating: 4.9, sizes: ["Free"], color: "Red", brand: "Nithaliram", stock: 8 },
    { id: 5, name: "Men's Cotton Blazer", category: "men", subcategory: "western", price: 3999, originalPrice: 5999, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400", rating: 4.4, sizes: ["M", "L", "XL"], color: "Navy", brand: "Nithaliram", stock: 12 },
    { id: 6, name: "Women's A-Line Dress", category: "women", subcategory: "western", price: 2499, originalPrice: 3999, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400", rating: 4.6, sizes: ["S", "M", "L"], color: "Pink", brand: "Nithaliram", stock: 18 },
    { id: 7, name: "Kids Denim Jacket", category: "kids", subcategory: "western", price: 1299, originalPrice: 1999, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400", rating: 4.2, sizes: ["2-3Y", "4-5Y"], color: "Blue", brand: "MiniNithali", stock: 22 },
    { id: 8, name: "Embroidered Lehenga", category: "women", subcategory: "ethnic", price: 12999, originalPrice: 19999, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400", rating: 5.0, sizes: ["S", "M", "L"], color: "Maroon", brand: "Nithaliram", stock: 5 }
];

// Load Featured Products
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    const featured = products.slice(0, 8);
    featuredGrid.innerHTML = featured.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="btn-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist" onclick="addToWishlist(${product.id})">❤️</button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">
                    ₹${product.price}
                    <span class="product-original-price">₹${product.originalPrice}</span>
                </div>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '½' : ''}
                    <span style="color:#666">(${product.rating})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    setInterval(nextSlide, 5000);
}

// Countdown Timer
function startCountdown() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);
    targetDate.setHours(23, 59, 59);
    
    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;
        
        if (diff <= 0) {
            document.getElementById('countdown').innerHTML = "Offer Expired!";
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (86400000)) / (3600000));
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Newsletter Subscription
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        showToast(`Subscribed with ${email}!`);
        newsletterForm.reset();
    });
}

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Cart Functions
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Added to cart!');
    animateCartIcon();
}

function addToWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistCount();
        showToast('Added to wishlist!');
    } else {
        showToast('Already in wishlist!');
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = totalItems;
}

function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishCount = document.getElementById('wishlistCount');
    if (wishCount) wishCount.textContent = wishlist.length;
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.action-item:last-child i');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    }
}

// Page Navigation
document.getElementById('cartBtn')?.addEventListener('click', () => {
    window.location.href = 'cart.html';
});

document.getElementById('wishlistBtn')?.addEventListener('click', () => {
    window.location.href = 'wishlist.html';
});

document.getElementById('userBtn')?.addEventListener('click', () => {
    window.location.href = 'login.html';
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    startCountdown();
    updateCartCount();
    updateWishlistCount();
    
    // Category cards click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            window.location.href = `shop.html?category=${category}`;
        });
    });
});