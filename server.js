// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());

// ===== MongoDB connection =====
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/apnamart';

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB error:', err));

// ===== Schemas & Models =====
const productSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: String,
  price: Number,
  orig: Number,
  category: String,
  gender: String,
  seller: String,
  sellerId: String,
  rating: Number,
  image: String,
});

const orderSchema = new mongoose.Schema({
  id: String,
  createdAt: { type: Date, default: Date.now },
  items: [
    {
      name: String,
      qty: Number,
      price: Number,
    },
  ],
  total: Number,
  statusIndex: Number,
});

const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

// ===== Simple demo login (no DB) =====
const DEMO_USER = {
  email: 'user@example.com',
  password: '123456',
};

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  console.log('LOGIN BODY:', req.body);

  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return res.json({ ok: true, email });
  }
  return res.status(401).json({ ok: false, message: 'Invalid credentials' });
});

// ===== Seed products for ApnaMart UI =====
const SEED_PRODUCTS = [
  // Electronics
  {
    id: 1,
    name: 'Apple iPhone 16 Pro Max 256GB',
    price: 119999,
    orig: 139999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S25 Ultra 512GB',
    price: 94999,
    orig: 109999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    name: 'Apple MacBook Pro M3 16GB 512GB SSD',
    price: 159999,
    orig: 179999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: 29999,
    orig: 34999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1510070009289-b5bc34383727?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    name: 'OnePlus 13 512GB 5G',
    price: 64999,
    orig: 69999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1510552781524-4c0a96597777?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    name: 'Sony PlayStation 5 Slim',
    price: 49999,
    orig: 54999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1606813907291-01cf41642c6e?w=800&h=600&fit=crop',
  },
  {
    id: 7,
    name: 'Dell XPS 13 OLED i7 16GB',
    price: 109999,
    orig: 129999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800&h=600&fit=crop',
  },
  {
    id: 8,
    name: 'JBL Flip 6 Bluetooth Speaker',
    price: 7999,
    orig: 9999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
  },
  {
    id: 9,
    name: 'Apple Watch Ultra 2 GPS + Cellular',
    price: 79999,
    orig: 89999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1524593855627-0880a8e79f3f?w=800&h=600&fit=crop',
  },
  {
    id: 10,
    name: 'Bose QuietComfort Earbuds II',
    price: 19999,
    orig: 24999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1512499617640-c2f999018b72?w=800&h=600&fit=crop',
  },
  {
    id: 11,
    name: 'LG 55-inch OLED 4K Smart TV',
    price: 89999,
    orig: 109999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=600&fit=crop',
  },
  {
    id: 12,
    name: 'Canon EOS R5 Mirrorless Camera',
    price: 299999,
    orig: 349999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop',
  },
  {
    id: 37,
    name: 'Xiaomi Power Bank 20000mAh',
    price: 2499,
    orig: 2999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
  },
  {
    id: 38,
    name: 'Logitech MX Master 3 Mouse',
    price: 7499,
    orig: 8999,
    category: 'electronics',
    image:
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=600&fit=crop',
  },

  // Clothing
  {
    id: 13,
    name: 'Nike Air Max 270 React Men',
    price: 8999,
    orig: 11999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
  },
  {
    id: 14,
    name: 'Levis 501 Original Fit Jeans',
    price: 3499,
    orig: 4499,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&h=600&fit=crop',
  },
  {
    id: 15,
    name: 'Adidas Originals Hoodie Unisex',
    price: 5499,
    orig: 6999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=600&fit=crop',
  },
  {
    id: 16,
    name: 'Puma RS-X Sneakers White',
    price: 7999,
    orig: 9999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
  },
  {
    id: 17,
    name: 'Ray-Ban Wayfarer Sunglasses Black',
    price: 8999,
    orig: 10999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
  },
  {
    id: 18,
    name: 'Zara Slim Fit Cotton Shirt',
    price: 2499,
    orig: 3499,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1585386959984-a4155223f3f8?w=800&h=600&fit=crop',
  },
  {
    id: 19,
    name: 'Gucci Leather Belt Classic',
    price: 12999,
    orig: 15999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1528701800489-20be3c30c1d5?w=800&h=600&fit=crop',
  },
  {
    id: 20,
    name: 'H&M Summer Floral Dress',
    price: 1999,
    orig: 2999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=800&h=600&fit=crop',
  },
  {
    id: 39,
    name: 'Uniqlo Ultra Light Down Jacket',
    price: 3999,
    orig: 4999,
    category: 'clothing',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop',
  },

  // Books
  {
    id: 21,
    name: 'Atomic Habits - James Clear',
    price: 349,
    orig: 499,
    category: 'books',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop',
  },
  {
    id: 22,
    name: 'Rich Dad Poor Dad - Robert Kiyosaki',
    price: 299,
    orig: 399,
    category: 'books',
    image:
      'https://images.unsplash.com/photo-1528209392022-57ec54a45c38?w=800&h=600&fit=crop',
  },
  {
    id: 23,
    name: 'Sapiens - Yuval Noah Harari',
    price: 499,
    orig: 699,
    category: 'books',
    image:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&h=600&fit=crop',
  },
  {
    id: 24,
    name: 'The Psychology of Money - Morgan Housel',
    price: 399,
    orig: 499,
    category: 'books',
    image:
      'https://images.unsplash.com/photo-1473864803180-ca1b3d93c9ce?w=800&h=600&fit=crop',
  },
  {
    id: 40,
    name: 'Ikigai: The Japanese Secret',
    price: 349,
    orig: 499,
    category: 'books',
    image:
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&h=600&fit=crop',
  },

  // Home & Kitchen
  {
    id: 25,
    name: 'Instant Pot Duo 7-in-1 Cooker',
    price: 8999,
    orig: 10999,
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3133?w=800&h=600&fit=crop',
  },
  {
    id: 26,
    name: 'Philips Air Fryer XL',
    price: 12999,
    orig: 15999,
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=600&fit=crop',
  },
  {
    id: 27,
    name: 'IKEA Minimal Storage Cabinet',
    price: 4999,
    orig: 6999,
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
  },
  {
    id: 28,
    name: 'Dyson V11 Cordless Vacuum Cleaner',
    price: 44999,
    orig: 52999,
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
  },
  {
    id: 41,
    name: 'Set of 6 Ceramic Dinner Plates',
    price: 1999,
    orig: 2499,
    category: 'home',
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
  },

  // Groceries
  {
    id: 29,
    name: 'Organic Brown Rice 5kg',
    price: 599,
    orig: 799,
    category: 'groceries',
    image:
      'https://images.unsplash.com/photo-1586201375774-4593197c3a47?w=800&h=600&fit=crop',
  },
  {
    id: 30,
    name: 'Almonds Premium 500g',
    price: 499,
    orig: 699,
    category: 'groceries',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
  },
  {
    id: 31,
    name: 'Extra Virgin Olive Oil 1L',
    price: 899,
    orig: 1199,
    category: 'groceries',
    image:
      'https://images.unsplash.com/photo-1587361697525-653cd20c4bfc?w=800&h=600&fit=crop',
  },
  {
    id: 32,
    name: 'Organic Honey 500g Glass Jar',
    price: 399,
    orig: 599,
    category: 'groceries',
    image:
      'https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=800&h=600&fit=crop',
  },
  {
    id: 42,
    name: 'Fresh Mixed Vegetables Pack 1kg',
    price: 199,
    orig: 249,
    category: 'groceries',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
  },

  // Accessories
  {
    id: 33,
    name: 'Apple AirTag 4 Pack',
    price: 2499,
    orig: 2999,
    category: 'accessories',
    image:
      'https://images.unsplash.com/photo-1612178537253-5798b8bdb3df?w=800&h=600&fit=crop',
  },
  {
    id: 34,
    name: 'Wireless Charging Pad 15W',
    price: 1499,
    orig: 1999,
    category: 'accessories',
    image:
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac3a?w=800&h=600&fit=crop',
  },
  {
    id: 35,
    name: 'Leather Phone Case for iPhone',
    price: 999,
    orig: 1499,
    category: 'accessories',
    image:
      'https://images.unsplash.com/photo-1510552781524-4c0a96597777?w=800&h=600&fit=crop',
  },
  {
    id: 36,
    name: 'Tempered Glass Screen Protector Pack of 3',
    price: 499,
    orig: 799,
    category: 'accessories',
    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=600&fit=crop',
  },
  {
    id: 43,
    name: 'USB-C to Lightning Cable 1m',
    price: 699,
    orig: 999,
    category: 'accessories',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
  },
];

app.post('/api/seed-products', async (req, res) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(SEED_PRODUCTS);
    res.json({ ok: true, count: SEED_PRODUCTS.length });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Seed failed' });
  }
});

// ===== Products APIs =====
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ id: 1 });
    res.json(products);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// ===== Orders APIs =====
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to save order' });
  }
});

// ===== Static + entry HTML =====
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'intro.html'));
});

// ===== Start server =====
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
