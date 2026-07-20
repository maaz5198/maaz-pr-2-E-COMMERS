import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

function Dashboard({ authHeader }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [productForm, setProductForm] = useState({ categoryId: '', productName: '', description: '', price: '', quantity: '', image: '' });
  const [categoryForm, setCategoryForm] = useState({ categoryName: '', description: '', image: '' });

  const loadData = async () => {
    const token = localStorage.getItem('token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    try {
      const [productRes, categoryRes, usersRes, ordersRes] = await Promise.all([
        axios.get(`${API_URL}/api/product`),
        axios.get(`${API_URL}/api/category`),
        axios.get(`${API_URL}/api/auth/users`, { headers }),
        axios.get(`${API_URL}/api/order`, { headers })
      ]);
      setProducts(productRes.data);
      setCategories(categoryRes.data);
      setUsers(usersRes.data);
      setOrders(ordersRes.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to load admin data');
    }
  };

  useEffect(() => {
    loadData();
  }, [authHeader]);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/product`, { ...productForm, price: Number(productForm.price), quantity: Number(productForm.quantity) }, { headers: authHeader });
      setMessage('Product created successfully');
      setProductForm({ categoryId: '', productName: '', description: '', price: '', quantity: '', image: '' });
      loadData();
    } catch {
      setMessage('Failed to create product');
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/category`, categoryForm, { headers: authHeader });
      setMessage('Category created successfully');
      setCategoryForm({ categoryName: '', description: '', image: '' });
      loadData();
    } catch {
      setMessage('Failed to create category');
    }
  };

  return (
    <div>
      <h2>Admin Module</h2>
      <p>Admin Login • Dashboard • Category Management • Product Management • User Management • Order Management</p>
      {message ? <div className="badge">{message}</div> : null}

      <div className="stats">
        <div className="card"><h3>Dashboard</h3><strong>{products.length + categories.length + users.length + orders.length}</strong></div>
        <div className="card"><h3>Products</h3><strong>{products.length}</strong></div>
        <div className="card"><h3>Categories</h3><strong>{categories.length}</strong></div>
        <div className="card"><h3>Users</h3><strong>{users.length}</strong></div>
        <div className="card"><h3>Orders</h3><strong>{orders.length}</strong></div>
      </div>

      <div className="row">
        <div className="card" style={{ flex: 1 }}>
          <h3>Category Management</h3>
          <form className="form" onSubmit={handleCreateCategory}>
            <input placeholder="Category Name" value={categoryForm.categoryName} onChange={(e) => setCategoryForm({ ...categoryForm, categoryName: e.target.value })} />
            <input placeholder="Description" value={categoryForm.description} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} />
            <input placeholder="Image URL" value={categoryForm.image} onChange={(e) => setCategoryForm({ ...categoryForm, image: e.target.value })} />
            <button type="submit">Add Category</button>
          </form>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3>Product Management</h3>
          <form className="form" onSubmit={handleCreateProduct}>
            <select value={productForm.categoryId} onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}>
              <option value="">Select Category</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.categoryName}</option>)}
            </select>
            <input placeholder="Product Name" value={productForm.productName} onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })} />
            <input placeholder="Description" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
            <input placeholder="Price" type="number" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
            <input placeholder="Quantity" type="number" value={productForm.quantity} onChange={(e) => setProductForm({ ...productForm, quantity: e.target.value })} />
            <input placeholder="Image URL" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} />
            <button type="submit">Add Product</button>
          </form>
        </div>
      </div>

      <div className="row">
        <div className="card" style={{ flex: 1 }}>
          <h3>Product List</h3>
          <div className="grid">
            {products.map((product) => (
              <div key={product.id} className="card">
                <h4>{product.productName}</h4>
                <p>${product.price}</p>
                <p>Stock: {product.quantity}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h3>User Management</h3>
          {users.map((user) => (
            <div key={user.id} className="list-item">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span className="badge">{user.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Order Management</h3>
        {orders.map((order) => (
          <div key={order.id} className="list-item">
            <strong>Order {order.id}</strong>
            <span>${order.totalAmount}</span>
            <span className="badge">{order.orderStatus}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
