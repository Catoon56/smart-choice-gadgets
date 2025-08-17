// Product Data with TZS prices
const products = [{
        id: 1,
        name: "iPhone 14 Pro",
        price: 2150000,
        image: "images/iphone3.jpg",
        features: [
            "6.1-inch AMOLED display",
            "Triple camera setup",
            "128GB storage 6GB ram",
            "3200mAh battery",
            "5G connectivity"
        ]
    },
    {
        id: 2,
        name: "Wireless Earbuds",
        price: 20000,
        image: "images/pods.jpg",
        features: [
            "True wireless stereo",
            "30 hours playtime",
            "IPX5 water resistant",
            "Bluetooth 5.0",
            "Built-in microphone"
        ]
    },
    {
        id: 3,
        name: "Ultra HD Smart TV",
        price: 3250000,
        image: "images/smart.jpg",
        features: [
            "55-inch 4K display",
            "HDR10+ support",
            "Smart TV platform",
            "Dolby Atmos sound",
            "Multiple HDMI ports"
        ]
    },
    {
        id: 4,
        name: "Mac Air 2023",
        price: 3750000,
        image: "images/mac.jpg",
        features: [
            "15.6-inch FHD display",
            "Intel Core i7 processor",
            "16GB RAM, 512GB SSD",
            "Backlit keyboard",
            "IOS"
        ]
    },
    {
        id: 5,
        name: "Fast Charger 65W",
        price: 18500,
        image: "images/Charge1.jpg",
        features: [
            "65W USB-C charger",
            "GaN technology",
            "Compact design",
            "Fast charging compatible",
            "Overheat protection"
        ]
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 50000,
        image: "images/bt2.jpg",
        features: [
            "20W stereo sound",
            "IPX7 waterproof",
            "24-hour battery",
            "Bluetooth 5.0",
            "Built-in microphone"
        ]
    },
    {
        id: 7,
        name: "Gaming Mouse",
        price: 15000,
        image: "images/mouse.jpg",
        features: [
            "16000 DPI sensor",
            "RGB lighting",
            "6 programmable buttons",
            "Ergonomic design",
            "Braided cable"
        ]
    },
    {
        id: 8,
        name: "Power Bank 20000mAh",
        price: 10000,
        image: "images/powerbank.jpg",
        features: [
            "20000mAh capacity",
            "18W fast charging",
            "Dual USB ports",
            "LED power indicator",
            "Compact design"
        ]
    },
    {
        id: 9,
        name: "Nokia",
        price: 30000,
        image: "images/nokia.jpg",
        features: [
            "1.8-inch AMOLED display",
            "128MB ram",
            "1450mAh battery",
            "single line"
        ]
    },
    {
        id: 10,
        name: "Realme 15 Pro",
        price: 120000,
        image: "images/redme.jpg",
        features: [
            "6.8-inch 1280x28000 display",
            "Triple camera setup",
            "128GB storage 4GB ram",
            "7000mAh battery",
            "Double line"
        ]
    },
    {
        id: 11,
        name: "Vivo Y02",
        price: 215000,
        image: "images/vivo.jpg",
        features: [
            "6.51-inch AMOLED display",
            "8MP Camera",
            "128GB storage 3GB ram",
            "5000mAh battery",
            "4G connectivity"
        ]
    },
    {
        id: 12,
        name: "JBL Speaker",
        price: 250000,
        image: "images/bleeoo.jpg",
        features: [
            "Wireless speaker",
            "Plastic Material",
            "Standardized quality control",
            "Inbuilt battery",
            "2 wireless Microphone"
        ]
    },
    {
        id: 13,
        name: "Hot 50 Pro+",
        price: 300000,
        image: "images/hot50-pro.jpg",
        features: [
            "6.1-inch AMOLED display",
            "Triple camera setup",
            "128GB storage 6GB ram",
            "3200mAh battery",
            "5G connectivity"
        ]
    },
    {
        id: 14,
        name: "HP Elitebook Pro",
        price: 2150000,
        image: "images/Hp.jpg",
        features: [
            "15.6-inch FHD display",
            "Intel Core i7 processor",
            "16GB RAM, 512GB SSD",
            "Backlit keyboard",
            "Windows 11 Pro"
        ]
    },
    {
        id: 15,
        name: "HP Pavilion PC",
        price: 2150000,
        image: "images/mac.jpg",
        features: [
            "21.5-inch FHD display",
            "Intel Core i5 processor",
            "8GB RAM, 1TB HDD",
            "Windows 11 Home",
            "Wireless keyboard & mouse"
        ]
    },
    {
        id: 16,
        name: "Flash Drives",
        price: 15000,
        image: "images/flash1.jpg",
        features: [
            "USB 3.0 high speed",
            "64GB storage capacity",
            "Compact design",
            "Plug and play",
            "Compatible with all devices"
        ]
    }
];

// Business monitoring data
let businessData = JSON.parse(localStorage.getItem('businessData')) || {
    totalSales: 0,
    totalOrders: 0,
    popularProducts: {}
};

// Format TZS currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('sw-TZ', {
        style: 'decimal',
        maximumFractionDigits: 0
    }).format(amount) + ' TZS';
}

// Delivery fee in TZS
const DELIVERY_FEE = 12500;

// DOM Elements
const pages = {
    home: document.getElementById('home-page'),
    products: document.getElementById('products-page'),
    cart: document.getElementById('cart-page'),
    checkout: document.getElementById('checkout-page'),
    confirmation: document.getElementById('confirmation-page'),
    dashboard: document.getElementById('dashboard-page')
};

const navLinks = document.querySelectorAll('.nav-link');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const cartCountElements = document.querySelectorAll('#cart-count, #mobile-cart-count, #floating-cart-count');
const featuredProductsGrid = document.getElementById('featured-products');
const allProductsGrid = document.getElementById('all-products');
const cartItemsContainer = document.getElementById('cart-items');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutForm = document.getElementById('checkout-form');
const orderItemsContainer = document.getElementById('order-items');
const confirmationDetails = document.getElementById('confirmation-details');
const formspreeForm = document.getElementById('formspree-form');
const floatingCart = document.getElementById('floating-cart');
const mobileSearchInput = document.getElementById('mobile-search-input');

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the app
function init() {
    renderFeaturedProducts();
    renderAllProducts();
    updateCartCount();
    renderCartItems();
    setupEventListeners();

    // Initialize floating cart
    floatingCart.addEventListener('click', () => {
        navigateTo('cart');
    });

    // Mobile search functionality
    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterProducts(searchTerm);
        });
    }

    // Load business data
    updateBusinessDashboard();
}

// Filter products based on search term
function filterProducts(searchTerm) {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.features.some(feature => feature.toLowerCase().includes(searchTerm))
    );

    renderFilteredProducts(filteredProducts);
}

// Render filtered products
function renderFilteredProducts(filteredProducts) {
    allProductsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        allProductsGrid.innerHTML = '<p class="no-results">No products match your search</p>';
        return;
    }

    filteredProducts.forEach(product => {
        allProductsGrid.appendChild(createProductCard(product));
    });
}

// Render featured products on home page
function renderFeaturedProducts() {
    featuredProductsGrid.innerHTML = '';

    // Get first 4 products as featured
    const featuredProducts = products.slice(0, 4);

    featuredProducts.forEach(product => {
        featuredProductsGrid.appendChild(createProductCard(product));
    });
}

// Render all products on products page
function renderAllProducts() {
    allProductsGrid.innerHTML = '';

    products.forEach(product => {
        allProductsGrid.appendChild(createProductCard(product));
    });
}

// Create product card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="product-price">${formatCurrency(product.price)}</div>
            <ul class="product-features">
                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
    
    return card;
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
        });
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
    
    // Add to cart buttons (delegated event)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        }
        
        // Quantity controls
        if (e.target.classList.contains('quantity-btn')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            const isIncrease = e.target.classList.contains('increase');
            updateQuantity(itemId, isIncrease);
        }
        
        // Remove item
        if (e.target.classList.contains('remove-item')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            removeFromCart(itemId);
        }
    });
    
    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        navigateTo('checkout');
        renderOrderSummary();
    });
    
    // Checkout form submission
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processCheckout();
    });
}

// Navigation function
function navigateTo(page) {
    // Hide all pages
    Object.values(pages).forEach(page => page.classList.remove('active'));
    
    // Show selected page
    pages[page].classList.add('active');
    
    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Update dashboard if needed
    if (page === 'dashboard') {
        updateBusinessDashboard();
    }
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showCartNotification(product.name);
}

function updateQuantity(productId, isIncrease) {
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    if (isIncrease) {
        item.quantity += 1;
    } else {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            // If quantity would be 0, remove the item
            removeFromCart(productId);
            return;
        }
    }
    
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    renderCartItems();
    updateCheckoutButton();
}

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <p>Your cart is empty</p>
                <a href="#" class="btn" data-page="products">Browse Products</a>
            </div>
        `;
        
        document.getElementById('subtotal').textContent = formatCurrency(0);
        document.getElementById('delivery').textContent = formatCurrency(DELIVERY_FEE);
        document.getElementById('total').textContent = formatCurrency(DELIVERY_FEE);
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.dataset.id = item.id;
        
        itemElement.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
                <button class="remove-item">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn decrease">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly>
                    <button class="quantity-btn increase">+</button>
                </div>
                <div class="cart-item-subtotal">${formatCurrency(subtotal)}</div>
            </div>
        `;
        
        cartItemsContainer.appendChild(itemElement);
    });
    
    // Update totals
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal + DELIVERY_FEE;
    
    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('delivery').textContent = formatCurrency(DELIVERY_FEE);
    document.getElementById('total').textContent = formatCurrency(total);
}

function updateCheckoutButton() {
    checkoutBtn.disabled = cart.length === 0;
}

function renderOrderSummary() {
    orderItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        
        itemElement.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatCurrency(subtotal)}</span>
        `;
        
        orderItemsContainer.appendChild(itemElement);
    });
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal + DELIVERY_FEE;
    
    document.getElementById('order-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('order-delivery').textContent = formatCurrency(DELIVERY_FEE);
    document.getElementById('order-total').textContent = formatCurrency(total);
}

function submitToFormspree(formData) {
    // Set form values
    formspreeForm.elements.fullName.value = formData.fullName;
    formspreeForm.elements.phone.value = formData.phone;
    formspreeForm.elements.address.value = formData.address;
    formspreeForm.elements.paymentMethod.value = formData.paymentMethod;
    formspreeForm.elements.orderItems.value = JSON.stringify(formData.orderItems);
    formspreeForm.elements.subtotal.value = formData.subtotal;
    formspreeForm.elements.delivery.value = formData.delivery;
    formspreeForm.elements.total.value = formData.total;
    formspreeForm.elements._subject.value = formData._subject;
    
    // Create iframe to handle submission silently
    const iframe = document.createElement('iframe');
    iframe.name = 'formspree-iframe';
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    
    formspreeForm.target = 'formspree-iframe';
    formspreeForm.submit();
    
    // Clean up after submission
    setTimeout(() => {
        document.body.removeChild(iframe);
    }, 5000);
}

async function processCheckout() {
    const fullName = document.getElementById('full-name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Update business data
    const orderTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0) + DELIVERY_FEE;
    businessData.totalSales += orderTotal;
    businessData.totalOrders += 1;
    
    // Track popular products
    cart.forEach(item => {
        if (businessData.popularProducts[item.id]) {
            businessData.popularProducts[item.id].quantity += item.quantity;
        } else {
            businessData.popularProducts[item.id] = {
                name: item.name,
                quantity: item.quantity
            };
        }
    });
    
    localStorage.setItem('businessData', JSON.stringify(businessData));
    
    // Prepare data for Formspree
    const formData = {
        fullName,
        phone,
        address,
        paymentMethod: paymentMethod === 'cash' ? 'Cash on Delivery' : 'Mobile Money',
        orderItems: cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            subtotal: item.price * item.quantity
        })),
        subtotal: cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        delivery: DELIVERY_FEE,
        total: orderTotal,
        _subject: `New Order from ${fullName}`
    };
    
    // Submit to Formspree silently
    submitToFormspree(formData);
    
    // Render confirmation details
    renderConfirmationDetails(fullName, phone, address, paymentMethod);
    
    // Clear the cart
    cart = [];
    updateCart();
    
    // Update dashboard
    updateBusinessDashboard();
    
    // Navigate to confirmation page
    navigateTo('confirmation');
}

function renderConfirmationDetails(fullName, phone, address, paymentMethod) {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const total = subtotal + DELIVERY_FEE;
    
    confirmationDetails.innerHTML = '';
    
    const customerDetails = document.createElement('div');
    customerDetails.className = 'detail-section';
    customerDetails.innerHTML = `
        <h4>Customer Details</h4>
        <div class="detail-row">
            <span>Name:</span>
            <span>${fullName}</span>
        </div>
        <div class="detail-row">
            <span>Phone:</span>
            <span>${phone}</span>
        </div>
        <div class="detail-row">
            <span>Address:</span>
            <span>${address}</span>
        </div>
        <div class="detail-row">
            <span>Payment Method:</span>
            <span>${paymentMethod === 'cash' ? 'Cash on Delivery' : 'Mobile Money'}</span>
        </div>
    `;
    confirmationDetails.appendChild(customerDetails);
    
    const orderSummary = document.createElement('div');
    orderSummary.className = 'detail-section';
    orderSummary.innerHTML = `
        <h4>Order Summary</h4>
        ${cart.map(item => `
            <div class="detail-row">
                <span>${item.name} x ${item.quantity}</span>
                <span>${formatCurrency(item.price * item.quantity)}</span>
            </div>
        `).join('')}
        <div class="detail-row">
            <span>Subtotal:</span>
            <span>${formatCurrency(subtotal)}</span>
        </div>
        <div class="detail-row">
            <span>Delivery:</span>
            <span>${formatCurrency(DELIVERY_FEE)}</span>
        </div>
        <div class="detail-row">
            <span>Total:</span>
            <span>${formatCurrency(total)}</span>
        </div>
    `;
    confirmationDetails.appendChild(orderSummary);
}

function showCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${productName} added to cart</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Business monitoring functions
function updateBusinessDashboard() {
    if (!pages.dashboard) return;
    
    const dashboardElement = document.getElementById('dashboard-content');
    if (!dashboardElement) return;
    
    // Get top 3 popular products
    const popularProducts = Object.values(businessData.popularProducts)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 3);
    
    dashboardElement.innerHTML = `
        <div class="dashboard-card">
            <h3>Total Sales</h3>
            <p>${formatCurrency(businessData.totalSales)}</p>
        </div>
        <div class="dashboard-card">
            <h3>Total Orders</h3>
            <p>${businessData.totalOrders}</p>
        </div>
        <div class="dashboard-card">
            <h3>Popular Products</h3>
            <ul>
                ${popularProducts.map(product => `
                    <li>${product.name} (${product.quantity} sold)</li>
                `).join('')}
            </ul>
        </div>
    `;
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);