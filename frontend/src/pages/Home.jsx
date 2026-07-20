import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

function Home({ user, authHeader, onCartUpdated }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    axios.get(`${API_URL}/api/category`).then((res) => setCategories(res.data));
    axios.get(`${API_URL}/api/product`).then((res) => setProducts(res.data));
  }, []);

  const addToCart = async (product) => {
    if (!user) {
      setMessage('Please login to add products to cart');
      return;
    }

    try {
      await axios.post(`${API_URL}/api/cart`, { productId: product.id, quantity: 1, unitPrice: product.price }, { headers: authHeader });
      setMessage(`${product.productName} added to cart`);
      onCartUpdated?.();
    } catch (err) {
      setMessage('Unable to add item to cart');
    }
  };

  const visibleProducts = selectedCategory === 'all'
    ? products
    : products.filter((product) => product.categoryId === selectedCategory);

  const selectedCategoryName = selectedCategory === 'all'
    ? 'All products'
    : categories.find((category) => category.id === selectedCategory)?.categoryName || 'Selected category';

  return (
    <div>
      <div className="hero">
        <div>
          <h1>Online ECommerce Shopping System</h1>
          <p>Browse the catalog, manage your cart, and checkout securely with a smooth, modern shopping experience.</p>
        </div>
        <div className="hero-panel">
          <div className="hero-pill">Fresh picks</div>
          <div className="hero-pill">Fast checkout</div>
          <div className="hero-pill">Trusted quality</div>
        </div>
      </div>

      {message ? <div className="badge">{message}</div> : null}

      <div className="section-block">
        <div className="section-heading">
          <h2>Browse by category</h2>
          <span>Curated collections for every style</span>
        </div>
        <div className="grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`card category-card ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedCategory(category.id);
                }
              }}
            >
              <img src={category.image} alt={category.categoryName} />
              <h3>{category.categoryName}</h3>
              <p>{category.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-block">
        <div className="section-heading">
          <h2>Featured products</h2>
          <div className="section-actions">
            <span>{selectedCategoryName}</span>
            <button type="button" className="secondary" onClick={() => setSelectedCategory('all')}>View all</button>
          </div>
        </div>
        <div className="grid">
          {visibleProducts.length > 0 ? visibleProducts.map((product) => (
            <div key={product.id} className="card product-card">
              <img src={product.image} alt={product.productName} />
              <div className="card-body">
                <h3>{product.productName}</h3>
                <p>{product.description}</p>
                <div className="row between">
                  <strong>${product.price}</strong>
                  <span className="badge">Stock {product.quantity}</span>
                </div>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          )) : <div className="card empty-state">No products available for this category yet.</div>}
        </div>
      </div>
    </div>
  );
}

export default Home;
