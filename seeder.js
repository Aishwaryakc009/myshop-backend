const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');

dotenv.config();
connectDB();

const products = [
  {
    name: "Wireless Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Premium sound quality with noise cancellation.",
    category: "Electronics",
    stock: 10,
  },
  {
    name: "Running Shoes",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Lightweight and comfortable for everyday running.",
    category: "Footwear",
    stock: 15,
  },
  {
    name: "Backpack",
    price: 1499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Spacious and durable for travel or daily use.",
    category: "Accessories",
    stock: 20,
  },
  {
    name: "Sunglasses",
    price: 999,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    description: "UV protection with a stylish look.",
    category: "Accessories",
    stock: 25,
  },
  {
    name: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Track your fitness and stay connected.",
    category: "Electronics",
    stock: 8,
  },
  {
    name: "Laptop Stand",
    price: 799,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    description: "Ergonomic aluminum stand for your laptop.",
    category: "Electronics",
    stock: 30,
  },
];

const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Products seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();