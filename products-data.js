// Product Database - Customize with your actual products
const productsData = [
    {
        id: 1,
        name: "Luxury Gift Hamper",
        price: 2999,
        description: "A beautifully curated selection of premium gifts including artisan chocolates, scented candles, and exotic tea blends. Perfect for corporate gifting or special occasions.",
        features: [
            "Premium quality items",
            "Elegant packaging with gift ribbon",
            "Includes 5 different products",
            "Eco-friendly materials",
            "Ready to gift"
        ],
        sku: "GIFT-001",
        images: [
            "https://images.unsplash.com/photo-1513306783289-025f5b846b35?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1513306783289-025f5b846b35?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1513306783289-025f5b846b35?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1513306783289-025f5b846b35?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 2,
        name: "Personalized Gift Box",
        price: 1499,
        description: "Customize your gift with personal touches. Choose from various themes and add your personal message to make it truly special.",
        features: [
            "Fully customizable",
            "Add your personal message",
            "Multiple theme options",
            "Premium wrapping included",
            "Fast customization"
        ],
        sku: "GIFT-002",
        images: [
            "https://images.unsplash.com/photo-1469553780212-405b6bda42ec?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1469553780212-405b6bda42ec?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1469553780212-405b6bda42ec?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 3,
        name: "Premium Skincare Set",
        price: 3499,
        description: "A luxurious collection of international skincare products. Dermatologist-tested and suitable for all skin types.",
        features: [
            "International brands",
            "Dermatologist approved",
            "Cruelty-free products",
            "Suitable for all skin types",
            "Professional gift packaging"
        ],
        sku: "GIFT-003",
        images: [
            "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 4,
        name: "Artisan Coffee & Tea Collection",
        price: 1999,
        description: "A curated selection of premium coffees and teas from around the world. Perfect for tea and coffee enthusiasts.",
        features: [
            "Sourced from top plantations",
            "Freshly roasted and packed",
            "Multiple varieties included",
            "Premium packaging",
            "Includes brewing guide"
        ],
        sku: "GIFT-004",
        images: [
            "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 5,
        name: "Wellness & Aromatherapy Kit",
        price: 2499,
        description: "Create a spa-like experience at home with our wellness kit including essential oils, bath bombs, and aromatherapy diffuser.",
        features: [
            "Essential oils collection",
            "Bath bombs set",
            "Aromatherapy diffuser",
            "Relaxation guide included",
            "Luxury packaging"
        ],
        sku: "GIFT-005",
        images: [
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop"
        ]
    }
];

// Helper function to get product by ID
function getProductById(id) {
    return productsData.find(p => p.id === parseInt(id));
}

// Helper function to get featured products (first 4)
function getFeaturedProducts() {
    return productsData.slice(0, 4);
}

// Helper function to get related products
function getRelatedProducts(currentProductId, limit = 4) {
    return productsData.filter(p => p.id !== parseInt(currentProductId)).slice(0, limit);
}