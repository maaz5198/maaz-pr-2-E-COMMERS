const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'db.json');

const initialState = {
  users: [],
  categories: [
    { id: 'cat-1', categoryName: 'Electronics', description: 'Smart devices and accessories', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80' },
    { id: 'cat-2', categoryName: 'Fashion', description: 'Stylish clothing and accessories', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' }
  ],
  products: [
    { id: 'prod-1', categoryId: 'cat-1', productName: 'Wireless Headphones', description: 'Immersive sound and comfort', price: 89.99, quantity: 15, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-2', categoryId: 'cat-2', productName: 'Running Shoes', description: 'Lightweight and durable', price: 74.5, quantity: 10, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-3', categoryId: 'cat-1', productName: 'Smart Watch', description: 'Track your day with elegant precision', price: 129.99, quantity: 8, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-4', categoryId: 'cat-2', productName: 'Leather Backpack', description: 'Premium comfort for daily essentials', price: 59.99, quantity: 12, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-5', categoryId: 'cat-1', productName: 'Laptop Stand', description: 'Ergonomic support for focused work', price: 39.5, quantity: 18, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-6', categoryId: 'cat-2', productName: 'Trendy Jacket', description: 'Stay stylish with a cozy everyday layer', price: 84.0, quantity: 7, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-7', categoryId: 'cat-1', productName: 'Portable Speaker', description: 'Rich sound for work and travel', price: 49.99, quantity: 14, image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-8', categoryId: 'cat-2', productName: 'Sunglasses', description: 'A polished finish for bright days', price: 32.0, quantity: 9, image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-9', categoryId: 'cat-1', productName: 'Wireless Mouse', description: 'Smooth control with a slim design', price: 24.5, quantity: 20, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80' },
    { id: 'prod-10', categoryId: 'cat-2', productName: 'Cotton Scarf', description: 'Soft texture for every season', price: 18.75, quantity: 16, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80' }
  ],
  cartItems: [],
  orders: []
};

let state = null;

function loadState() {
  if (state) {
    return state;
  }

  if (fs.existsSync(dbPath)) {
    const persistedState = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    state = {
      ...JSON.parse(JSON.stringify(initialState)),
      ...persistedState,
      users: Array.isArray(persistedState.users) ? persistedState.users : [],
      categories: Array.isArray(persistedState.categories) ? persistedState.categories : [],
      products: Array.isArray(persistedState.products) ? persistedState.products : [],
      cartItems: Array.isArray(persistedState.cartItems) ? persistedState.cartItems : [],
      orders: Array.isArray(persistedState.orders) ? persistedState.orders : []
    };

    const categoryIds = new Set(state.categories.map((category) => category.id));
    initialState.categories.forEach((category) => {
      if (!categoryIds.has(category.id)) {
        state.categories.push(category);
      }
    });

    const productIds = new Set(state.products.map((product) => product.id));
    initialState.products.forEach((product) => {
      if (!productIds.has(product.id)) {
        state.products.push(product);
      }
    });

    saveState();
  } else {
    state = JSON.parse(JSON.stringify(initialState));
    state.users.push({
      id: 'user-admin',
      name: 'Admin User',
      email: 'admin@example.com',
      password: bcrypt.hashSync('admin123', 10),
      mobile: '1234567890',
      address: 'Admin Street',
      role: 'admin',
      createdAt: new Date().toISOString()
    });
    saveState();
  }

  return state;
}

function saveState() {
  fs.writeFileSync(dbPath, JSON.stringify(state, null, 2));
}

function initStore() {
  return loadState();
}

function getState() {
  return loadState();
}

function createUser(payload) {
  const user = {
    id: `user-${Date.now()}`,
    ...payload,
    role: payload.role || 'user',
    password: bcrypt.hashSync(payload.password, 10),
    createdAt: new Date().toISOString()
  };
  state.users.push(user);
  saveState();
  return user;
}

function findUserByEmail(email) {
  return getState().users.find((user) => user.email === email);
}

function listUsers() {
  return getState().users;
}

function listCategories() {
  return getState().categories;
}

function createCategory(payload) {
  const category = { id: `cat-${Date.now()}`, ...payload };
  state.categories.push(category);
  saveState();
  return category;
}

function updateCategory(id, payload) {
  const index = state.categories.findIndex((item) => item.id === id);
  if (index === -1) return null;
  state.categories[index] = { ...state.categories[index], ...payload };
  saveState();
  return state.categories[index];
}

function deleteCategory(id) {
  const index = state.categories.findIndex((item) => item.id === id);
  if (index === -1) return false;
  state.categories.splice(index, 1);
  saveState();
  return true;
}

function listProducts() {
  return getState().products;
}

function getProductById(id) {
  return getState().products.find((product) => product.id === id);
}

function createProduct(payload) {
  const product = { id: `prod-${Date.now()}`, ...payload };
  state.products.push(product);
  saveState();
  return product;
}

function updateProduct(id, payload) {
  const index = state.products.findIndex((item) => item.id === id);
  if (index === -1) return null;
  state.products[index] = { ...state.products[index], ...payload };
  saveState();
  return state.products[index];
}

function deleteProduct(id) {
  const index = state.products.findIndex((item) => item.id === id);
  if (index === -1) return false;
  state.products.splice(index, 1);
  saveState();
  return true;
}

function listCart(userId) {
  return getState().cartItems.filter((item) => item.userId === userId);
}

function addToCart(userId, payload) {
  const existing = state.cartItems.find((item) => item.userId === userId && item.productId === payload.productId);
  if (existing) {
    existing.quantity += payload.quantity;
    existing.totalPrice = existing.quantity * existing.unitPrice;
  } else {
    state.cartItems.push({
      id: `cart-${Date.now()}`,
      userId,
      productId: payload.productId,
      quantity: payload.quantity,
      unitPrice: payload.unitPrice,
      totalPrice: payload.quantity * payload.unitPrice
    });
  }
  saveState();
  return listCart(userId);
}

function updateCartItem(id, quantity) {
  const item = state.cartItems.find((entry) => entry.id === id);
  if (!item) return null;
  item.quantity = quantity;
  item.totalPrice = item.quantity * item.unitPrice;
  saveState();
  return item;
}

function removeCartItem(id) {
  const index = state.cartItems.findIndex((item) => item.id === id);
  if (index === -1) return false;
  state.cartItems.splice(index, 1);
  saveState();
  return true;
}

function clearCart(userId) {
  state.cartItems = state.cartItems.filter((item) => item.userId !== userId);
  saveState();
  return true;
}

function createOrder(userId, items, totalAmount) {
  const order = {
    id: `order-${Date.now()}`,
    userId,
    products: items,
    totalAmount,
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
    createdAt: new Date().toISOString()
  };
  state.orders.push(order);
  saveState();
  return order;
}

function listOrders(userId = null, role = 'user') {
  const orders = getState().orders;
  if (!userId || role === 'admin') {
    return orders;
  }
  return orders.filter((order) => order.userId === userId);
}

module.exports = {
  initStore,
  getState,
  createUser,
  findUserByEmail,
  listUsers,
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  listCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  createOrder,
  listOrders
};
