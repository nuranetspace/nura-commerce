// ============= CART MANAGEMENT =============
class Cart {
    constructor() {
        this.items = this.loadCart();
    }

    loadCart() {
        const saved = localStorage.getItem('giftco_cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('giftco_cart', JSON.stringify(this.items));
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                quantity: quantity
            });
        }
        
        this.saveCart();
        showNotification(`${product.name} added to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    clear() {
        this.items = [];
        this.saveCart();
    }
}

// Global cart instance
const cart = new Cart();

// ============= UTILITY FUNCTIONS =============
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const count = cart.getItemCount();
    cartCountElements.forEach(el => el.textContent = count);
}

function showNotification(message) {
    // Simple notification - you can enhance this
    alert(message);
}

function formatPrice(price) {
    return '₹' + price.toLocaleString('en-IN');
}

// ============= PRODUCT RENDERING =============
function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}">
            </div>
            <div class="product-body">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <p class="product-description">${product.description.substring(0, 100)}...</p>
                <a href="product.html?id=${product.id}" class="view-button">View Details</a>
            </div>
        </div>
    `;
}

function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featured = getFeaturedProducts();
    container.innerHTML = featured.map(product => renderProductCard(product)).join('');
}

function loadAllProducts() {
    const container = document.getElementById('all-products');
    if (!container) return;

    container.innerHTML = productsData.map(product => renderProductCard(product)).join('');
}

function loadProductDetail(productId) {
    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    // Update page title
    document.getElementById('product-title').textContent = product.name + ' - Gift Co.';

    // Product info
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = formatPrice(product.price);
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-sku').textContent = product.sku;

    // Features
    const featuresList = document.getElementById('features-list');
    featuresList.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');

    // Images
    const mainImage = document.getElementById('main-image');
    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    const thumbnailGallery = document.getElementById('thumbnail-gallery');
    thumbnailGallery.innerHTML = product.images.map((image, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${image}', this)">
            <img src="${image}" alt="Product image ${index + 1}">
        </div>
    `).join('');

    // Related products
    const relatedContainer = document.getElementById('related-products');
    const related = getRelatedProducts(productId);
    relatedContainer.innerHTML = related.map(p => renderProductCard(p)).join('');

    // Add to cart handler
    setupAddToCartHandler(product);
}

function changeMainImage(imageSrc, element) {
    document.getElementById('main-image').src = imageSrc;
    document.querySelectorAll('.thumbnail').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
}

function setupAddToCartHandler(product) {
    let quantity = 1;

    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');
    const quantityInput = document.getElementById('quantity');
    const addToCartBtn = document.getElementById('add-to-cart');

    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            quantity = Math.max(1, quantity - 1);
            quantityInput.value = quantity;
        });
    }

    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            quantity++;
            quantityInput.value = quantity;
        });
    }

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            cart.addItem(product, quantity);
            updateCartCount();
        });
    }
}

// ============= INITIALIZE ON LOAD =============
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});