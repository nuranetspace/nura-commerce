// ============= CONFIGURATION =============
let DELIVERY_CHARGE = 100;
let GST_RATE = 0.18; // 18%

// ============= PINCODE LOOKUP =============
function lookupPincode(pincode) {
    // Using a sample pincode database - you can integrate with actual API
    const pincodeData = {
        '190001': { city: 'Srinagar', state: 'Jammu & Kashmir' },
        '194101': { city: 'Kargil', state: 'Jammu & Kashmir' },
        '194402': { city: 'Ladakh', state: 'Ladakh' },
        '191101': { city: 'Baramulla', state: 'Jammu & Kashmir' },
        '192201': { city: 'Sopore', state: 'Jammu & Kashmir' },
        '180012': { city: 'Chamba', state: 'Himachal Pradesh' },
        '110001': { city: 'New Delhi', state: 'Delhi' },
        '400001': { city: 'Mumbai', state: 'Maharashtra' },
        '560001': { city: 'Bangalore', state: 'Karnataka' },
        '700001': { city: 'Kolkata', state: 'West Bengal' },
        '600001': { city: 'Chennai', state: 'Tamil Nadu' },
        '500001': { city: 'Hyderabad', state: 'Telangana' },
        '380001': { city: 'Ahmedabad', state: 'Gujarat' },
        '201001': { city: 'Greater Noida', state: 'Uttar Pradesh' },
        '302001': { city: 'Jaipur', state: 'Rajasthan' },
        '421201': { city: 'Pune', state: 'Maharashtra' },
        '603103': { city: 'Kanchipuram', state: 'Tamil Nadu' },
        '641001': { city: 'Salem', state: 'Tamil Nadu' },
        '682001': { city: 'Kochi', state: 'Kerala' },
        '755001': { city: 'Rourkela', state: 'Odisha' }
    };

    return pincodeData[pincode] || null;
}

// ============= FORM VALIDATION =============
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone) {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone.replace(/\D/g, ''));
}

function validatePincode(pincode) {
    const regex = /^[0-9]{6}$/;
    return regex.test(pincode);
}

// ============= ORDER ID GENERATION =============
function generateTrackingId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `ORD-${timestamp}-${random}`.substring(0, 15);
}

// ============= CART DISPLAY =============
function loadCheckoutCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    const cartItems = cart.items;

    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p style="padding: var(--spacing-lg); text-align: center; color: var(--text-light);">Your cart is empty. <a href="products.html">Continue shopping</a></p>';
        return;
    }

    cartItemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">
                    <span>₹${item.price}</span>
                    <span>Qty: ${item.quantity}</span>
                </div>
            </div>
            <div style="text-align: right; font-weight: 600;">
                ₹${item.price * item.quantity}
            </div>
        </div>
    `).join('');
}

// ============= PRICE CALCULATION =============
function calculateTotals() {
    const subtotal = cart.getTotal();
    const deliveryCharge = DELIVERY_CHARGE;
    const gst = (subtotal + deliveryCharge) * GST_RATE;
    const total = subtotal + deliveryCharge + gst;

    return {
        subtotal,
        deliveryCharge,
        gst,
        total
    };
}

function updatePriceSummary() {
    const totals = calculateTotals();

    const subtotalEl = document.getElementById('subtotal');
    const deliveryEl = document.getElementById('delivery-charge-total');
    const gstEl = document.getElementById('gst-amount');
    const totalEl = document.getElementById('total-amount');

    if (subtotalEl) subtotalEl.textContent = totals.subtotal.toFixed(2);
    if (deliveryEl) deliveryEl.textContent = totals.deliveryCharge.toFixed(2);
    if (gstEl) gstEl.textContent = totals.gst.toFixed(2);
    if (totalEl) totalEl.textContent = totals.total.toFixed(2);
}

// ============= PINCODE HANDLER =============
function setupPincodeHandler() {
    const pincodeInput = document.getElementById('pincode');
    const cityInput = document.getElementById('city');
    const stateInput = document.getElementById('state');
    const pincodeError = document.getElementById('pincode-error');

    if (!pincodeInput) return;

    pincodeInput.addEventListener('blur', () => {
        const pincode = pincodeInput.value.trim();
        pincodeError.textContent = '';

        if (!pincode) return;

        if (!validatePincode(pincode)) {
            pincodeError.textContent = 'Please enter a valid 6-digit pincode';
            cityInput.value = '';
            stateInput.value = '';
            return;
        }

        const locationData = lookupPincode(pincode);
        if (locationData) {
            cityInput.value = locationData.city;
            stateInput.value = locationData.state;
        } else {
            pincodeError.textContent = 'Pincode not found in our service area';
            cityInput.value = '';
            stateInput.value = '';
        }
    });
}

// ============= FORM SUBMISSION =============
function setupFormSubmission() {
    const form = document.getElementById('order-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate cart
        if (cart.items.length === 0) {
            alert('Your cart is empty');
            window.location.href = 'products.html';
            return;
        }

        // Get form data
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const pincode = document.getElementById('pincode').value.trim();
        const city = document.getElementById('city').value.trim();
        const state = document.getElementById('state').value.trim();
        const address1 = document.getElementById('address1').value.trim();
        const address2 = document.getElementById('address2').value.trim();
        const fullname = document.getElementById('fullname').value.trim();

        // Validate fields
        if (!email || !validateEmail(email)) {
            alert('Please enter a valid email');
            return;
        }

        if (!phone || !validatePhone(phone)) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }

        if (!pincode || !validatePincode(pincode)) {
            alert('Please enter a valid 6-digit pincode');
            return;
        }

        if (!city || !state) {
            alert('Please select a valid pincode');
            return;
        }

        if (!address1) {
            alert('Please enter address line 1');
            return;
        }

        if (!fullname) {
            alert('Please enter your full name');
            return;
        }

        // Create order object
        const totals = calculateTotals();
        const order = {
            trackingId: generateTrackingId(),
            email,
            phone,
            fullname,
            address1,
            address2,
            pincode,
            city,
            state,
            items: cart.items.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            subtotal: totals.subtotal,
            deliveryCharge: totals.deliveryCharge,
            gst: totals.gst,
            totalAmount: totals.total,
            paymentMethod: 'COD',
            orderDate: new Date().toISOString(),
            status: 'confirmed'
        };

        // Save to Firebase
        try {
            await saveOrderToFirebase(order);
        } catch (error) {
            console.error('Firebase error:', error);
            alert('Note: Firebase not configured. Order details saved locally.');
        }

        // Save to session and redirect
        sessionStorage.setItem('lastOrder', JSON.stringify(order));
        cart.clear();
        updateCartCount();
        
        window.location.href = 'success.html';
    });
}

// ============= FIREBASE INTEGRATION =============
async function saveOrderToFirebase(order) {
    // This function requires Firebase configuration
    // Check if Firebase is initialized
    if (typeof firebase === 'undefined') {
        console.log('Firebase not initialized. Configure in config.js');
        return;
    }

    try {
        // Save to Firestore
        const db = firebase.firestore();
        await db.collection('orders').add({
            ...order,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        console.log('Order saved to Firebase');
        
        // Send confirmation email (optional - requires backend)
        // await sendConfirmationEmail(order);
    } catch (error) {
        console.error('Error saving order:', error);
        throw error;
    }
}

// ============= CHECKOUT PAGE INITIALIZATION =============
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('order-form')) {
        loadCheckoutCart();
        updatePriceSummary();
        setupPincodeHandler();
        setupFormSubmission();
        updateCartCount();

        // Update delivery charge if configured
        const deliveryChargeElement = document.getElementById('delivery-charge');
        if (deliveryChargeElement) {
            deliveryChargeElement.textContent = DELIVERY_CHARGE;
        }
    }
});