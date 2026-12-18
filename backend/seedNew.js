const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const dns = require('dns');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config({ path: path.join(__dirname, '.env') });

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Over-ear wireless headphones with active noise cancellation, 30-hour battery life, and deep balanced audio.',
    price: 12999,
    category: 'Electronics',
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ratings: 4.8,
    numReviews: 42
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Compact water-resistant Bluetooth speaker delivering crisp 360-degree sound with up to 12 hours of playtime.',
    price: 3499,
    category: 'Electronics',
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.6,
    numReviews: 29
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'Tactile mechanical keyboard with customizable RGB backlighting, durable keycaps, and a braided USB-C cable.',
    price: 5499,
    category: 'Electronics',
    stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.7,
    numReviews: 38
  },
  {
    name: 'Professional DSLR Camera',
    description: 'High-resolution DSLR camera with fast autofocus, 4K video recording, and crisp low-light performance.',
    price: 54999,
    category: 'Electronics',
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ratings: 4.9,
    numReviews: 51
  },
  {
    name: 'Ultrabook Laptop 14-inch',
    description: 'Slim aluminum laptop featuring a sharp 14-inch display, fast SSD storage, and all-day battery life for work or study.',
    price: 68999,
    category: 'Electronics',
    stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.8,
    numReviews: 19
  },
  {
    name: 'Minimalist Modern Chair',
    description: 'Ergonomic accent chair with clean lines and cushioned support, crafted for modern living rooms and workspaces.',
    price: 7999,
    category: 'Furniture',
    stock: 16,
    imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ratings: 4.4,
    numReviews: 14
  },
  {
    name: 'Architectural Desk Lamp',
    description: 'Adjustable matte-finish LED desk lamp offering warm and cool lighting modes for focused reading and desk work.',
    price: 2299,
    category: 'Home & Lighting',
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.5,
    numReviews: 23
  },
  {
    name: 'Athletic Running Sneakers',
    description: 'Lightweight breathable running shoes with responsive foam cushioning and high-grip soles for everyday training.',
    price: 3999,
    category: 'Footwear',
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ratings: 4.6,
    numReviews: 89
  },
  {
    name: 'Classic Leather Jacket',
    description: 'Tailored full-grain style leather jacket with a soft inner lining, metal zippers, and timeless biker silhouette.',
    price: 6499,
    category: 'Clothing',
    stock: 14,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.7,
    numReviews: 27
  },
  {
    name: 'Minimalist Analog Wristwatch',
    description: 'Clean-dial stainless steel wristwatch with scratch-resistant glass and a comfortable strap for daily wear.',
    price: 4299,
    category: 'Accessories',
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.5,
    numReviews: 34
  },
  {
    name: 'Polarized Aviator Sunglasses',
    description: 'UV400 polarized sunglasses with lightweight metal frames designed to cut glare and complement casual or formal looks.',
    price: 1899,
    category: 'Accessories',
    stock: 45,
    imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.3,
    numReviews: 21
  },
  {
    name: 'Everyday Travel Backpack',
    description: 'Durable water-repellent backpack with a padded laptop sleeve, hidden pockets, and breathable shoulder straps.',
    price: 2799,
    category: 'Bags',
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1080',
    ratings: 4.7,
    numReviews: 46
  }
];

const importData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'vsy3009@gmail.com',
      password: hashedPassword,
      role: 'admin'
    });

    const insertedProducts = await Product.insertMany(products);

    console.log(`Data imported successfully! Admin: ${adminUser.email}, Products: ${insertedProducts.length}`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

importData();
