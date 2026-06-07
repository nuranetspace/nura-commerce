// ============= FIREBASE CONFIGURATION =============
// Replace these with your Firebase project credentials
// You can find these in Firebase Console > Project Settings > Web App

const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "YOUR_API_KEY_HERE",
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "your-project-id",
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "123456789",
    appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:123456789:web:abcdef123456"
};

// ============= STORE CONFIGURATION =============
const storeConfig = {
    storeName: "Gift Co.",
    storeEmail: "contact@giftco.com",
    storePhone: "+91-XXXXX-XXXXX",
    
    // Delivery Configuration
    deliveryCharge: 100,
    deliveryDays: "3-5 business days",
    
    // Tax Configuration
    gstRate: 0.18, // 18% GST
    
    // Social Links
    instagram: "https://instagram.com/yourprofile",
    
    // Payment Methods
    acceptedPaymentMethods: ["COD"], // Add more as needed
    
    // Contact Info
    address: "Your Store Address, City, State - Pincode",
    website: "https://giftco.com"
};

// ============= ENVIRONMENT VARIABLES =============
// Create a .env file in the project root with these variables:
/*
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_STORE_EMAIL=your_email@gmail.com
REACT_APP_DELIVERY_CHARGE=100
*/

// ============= FIREBASE INITIALIZATION =============
// Uncomment when Firebase is set up

/*
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
*/

// For now, Firebase operations will gracefully fail if not configured
console.log('%c Gift Co. Configuration Loaded', 'color: #000; font-weight: bold;');
console.log('%c To enable Firebase:', 'color: #666;');
console.log('1. Create a Firebase project at https://firebase.google.com');
console.log('2. Get your credentials from Firebase Console');
console.log('3. Update the firebaseConfig object in config.js');
console.log('4. Create a .env file in the project root with your credentials');