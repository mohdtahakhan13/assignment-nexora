const mongoose = require('mongoose');
const dotenv = require('dotenv');
const axios = require('axios');
const Product = require('./models/Product');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Premium luxury products data with USD pricing for elegant theme
const luxuryProducts = [
  // Luxury Fashion Category
  {
    name: "Designer Silk Evening Gown",
    price: 899.99,
    originalPrice: 1299.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop",
    description: "Handcrafted silk evening gown with intricate embroidery and pearl detailing. Perfect for special occasions and red carpet events.",
    stock: 12,
    category: "luxury-fashion",
    featured: true,
    rating: 4.9,
    reviews: 47,
    freeShipping: true
  },
  {
    name: "Italian Leather Handbag",
    price: 649.99,
    originalPrice: 899.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop",
    description: "Premium full-grain Italian leather handbag with gold-plated hardware and spacious interior compartments.",
    stock: 18,
    category: "luxury-fashion",
    featured: true,
    rating: 4.8,
    reviews: 89,
    freeShipping: true
  },
  {
    name: "Swiss Automatic Watch",
    price: 2499.99,
    originalPrice: 3499.99,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop",
    description: "Swiss-made automatic movement watch with sapphire crystal and 24k gold plating. Water resistant to 100m.",
    stock: 8,
    category: "luxury-fashion",
    featured: true,
    rating: 5.0,
    reviews: 34,
    freeShipping: true
  },
  {
    name: "Cashmere Winter Coat",
    price: 799.99,
    originalPrice: 1099.99,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop",
    description: "100% pure cashmere double-breasted winter coat with fox fur collar and tailored fit.",
    stock: 15,
    category: "luxury-fashion",
    featured: false,
    rating: 4.7,
    reviews: 56,
    freeShipping: true
  },
  {
    name: "Designer Leather Boots",
    price: 549.99,
    originalPrice: 749.99,
    image: "data:image/jpeg;base64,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",
    description: "Handmade leather ankle boots with cushioned insoles and durable rubber soles. Available in multiple colors.",
    stock: 22,
    category: "luxury-fashion",
    featured: false,
    rating: 4.6,
    reviews: 78,
    freeShipping: true
  },

  // Smart Electronics Category
  {
    name: "Ultra-Slim Laptop Pro",
    price: 1899.99,
    originalPrice: 2299.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
    description: "14-inch ultra-slim laptop with 4K OLED display, 16GB RAM, and 1TB SSD. Perfect for professionals and creatives.",
    stock: 25,
    category: "smart-electronics",
    featured: true,
    rating: 4.8,
    reviews: 124,
    freeShipping: true
  },
  {
    name: "Wireless Noise-Canceling Headphones",
    price: 449.99,
    originalPrice: 599.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio.",
    stock: 35,
    category: "smart-electronics",
    featured: true,
    rating: 4.9,
    reviews: 267,
    freeShipping: true
  },
  {
    name: "Smart Home Hub Pro",
    price: 299.99,
    originalPrice: 399.99,
    image: "data:image/jpeg;base64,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",
    description: "Central control hub for your smart home with voice assistant, 4K camera, and compatibility with 1000+ devices.",
    stock: 40,
    category: "smart-electronics",
    featured: false,
    rating: 4.7,
    reviews: 89,
    freeShipping: true
  },
  {
    name: "4K Professional Camera",
    price: 3299.99,
    originalPrice: 4299.99,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop",
    description: "Professional mirrorless camera with 45MP sensor, 8K video recording, and advanced AI autofocus system.",
    stock: 12,
    category: "smart-electronics",
    featured: true,
    rating: 4.9,
    reviews: 45,
    freeShipping: true
  },
  {
    name: "Wireless Charging Station",
    price: 129.99,
    originalPrice: 179.99,
    image: "https://m.media-amazon.com/images/I/81L75ky4j2L.jpg",
    description: "3-in-1 wireless charging station for phone, watch, and earbuds with fast charging technology.",
    stock: 60,
    category: "smart-electronics",
    featured: false,
    rating: 4.5,
    reviews: 156,
    freeShipping: true
  },

  // Home Elegance Category
  {
    name: "Italian Marble Dining Table",
    price: 4599.99,
    originalPrice: 5999.99,
    image: "data:image/jpeg;base64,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",
    description: "Handcrafted Carrara marble dining table with solid wood base. Seats 8-10 people comfortably.",
    stock: 6,
    category: "home-elegance",
    featured: true,
    rating: 4.9,
    reviews: 23,
    freeShipping: false
  },
  {
    name: "Velvet Modular Sofa",
    price: 3299.99,
    originalPrice: 4299.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop",
    description: "Luxury velvet modular sofa with memory foam cushions and adjustable configurations. Available in 5 colors.",
    stock: 10,
    category: "home-elegance",
    featured: true,
    rating: 4.8,
    reviews: 67,
    freeShipping: false
  },
  {
    name: "Crystal Chandelier",
    price: 1899.99,
    originalPrice: 2499.99,
    image: "data:image/jpeg;base64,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",
    description: "Hand-cut crystal chandelier with LED lighting and dimmer control. Creates stunning light patterns.",
    stock: 8,
    category: "home-elegance",
    featured: false,
    rating: 4.7,
    reviews: 34,
    freeShipping: false
  },
  {
    name: "Egyptian Cotton Bed Set",
    price: 399.99,
    originalPrice: 549.99,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=500&fit=crop",
    description: "1000 thread count Egyptian cotton bed set with embroidered detailing. Includes duvet cover and pillowcases.",
    stock: 45,
    category: "home-elegance",
    featured: false,
    rating: 4.6,
    reviews: 89,
    freeShipping: true
  },
  {
    name: "Artisanal Ceramic Dinnerware",
    price: 299.99,
    originalPrice: 399.99,
    image: "data:image/jpeg;base64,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",
    description: "Hand-painted ceramic dinnerware set for 6 people. Microwave and dishwasher safe with unique patterns.",
    stock: 30,
    category: "home-elegance",
    featured: false,
    rating: 4.5,
    reviews: 56,
    freeShipping: true
  },
  {
    name: "Smart Air Purifier",
    price: 599.99,
    originalPrice: 799.99,
    image: "data:image/jpeg;base64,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",
    description: "HEPA air purifier with smart sensors, voice control, and coverage for large rooms up to 1000 sq ft.",
    stock: 28,
    category: "home-elegance",
    featured: true,
    rating: 4.8,
    reviews: 134,
    freeShipping: true
  },
  {
    name: "Designer Area Rug",
    price: 899.99,
    originalPrice: 1199.99,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&h=500&fit=crop",
    description: "Hand-woven wool area rug with contemporary geometric pattern. Available in multiple sizes and colors.",
    stock: 15,
    category: "home-elegance",
    featured: false,
    rating: 4.7,
    reviews: 42,
    freeShipping: false
  }
];

// Function to seed from Fake Store API (converted to USD for luxury theme)
const seedFromFakeStoreAPI = async () => {
  try {
    console.log('🛍️ Using premium luxury products with USD pricing...');
    return luxuryProducts;
  } catch (error) {
    console.log('⚠️ Using default luxury products');
    return luxuryProducts;
  }
};

// Main seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('✅ Cleared existing products');
    
    // Try Fake Store API first, fallback to mock data
    const products = await seedFromFakeStoreAPI();
    
    // Insert products
    await Product.insertMany(products);
    console.log(`✅ Successfully seeded ${products.length} premium products`);
    
    // Display seeded products by category
    const luxuryFashionProducts = products.filter(p => p.category === 'luxury-fashion');
    const smartElectronicsProducts = products.filter(p => p.category === 'smart-electronics');
    const homeEleganceProducts = products.filter(p => p.category === 'home-elegance');
    
    console.log('\n📋 Seeded Products by Category:');
    console.log(`\n👗 Luxury Fashion (${luxuryFashionProducts.length} items):`);
    luxuryFashionProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });
    
    console.log(`\n📱 Smart Electronics (${smartElectronicsProducts.length} items):`);
    smartElectronicsProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });
    
    console.log(`\n🏡 Home Elegance (${homeEleganceProducts.length} items):`);
    homeEleganceProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });
    
    console.log('\n🎉 Premium database seeding completed!');
    console.log('✨ Your elegant store is now ready with luxury products!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();