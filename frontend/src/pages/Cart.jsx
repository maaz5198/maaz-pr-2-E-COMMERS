import { useEffect, useState } from 'react';
import axios from 'axios';

function Cart({ user, authHeader }) {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');

  const loadCart = async () => {
    const res = await axios.get('/api/cart', { headers: authHeader });
    setItems(res.data);
  };

  useEffect(() => {
    loadCart();
  }, [authHeader]);

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    await axios.put(`/api/cart/${id}`, { quantity }, { headers: authHeader });
    loadCart();
  };

  const removeItem = async (id) => {
    await axios.delete(`/api/cart/${id}`, { headers: authHeader });
    loadCart();
  };

  const checkout = async () => {
    const totalAmount = items.reduce((sum, item) => sum + item.totalPrice, 0);
    await axios.post('/api/order', { items, totalAmount }, { headers: authHeader });
    await axios.delete('/api/cart/clear', { headers: authHeader });
    setItems([]);
    setMessage('Order placed successfully');
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <h2>Your Shopping Cart</h2>
          <p>Review your selections, adjust quantities, and proceed to checkout with confidence.</p>
        </div>
        <div className="badge">{items.length} item{items.length === 1 ? '' : 's'}</div>
      </div>

      {message ? <div className="badge">{message}</div> : null}

      {items.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet. Browse products to find your next favorite item.</p>
        </div>
      ) : (
        <div className="cart-body">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item-card">
                <div className="cart-item-content">
                  <div className="cart-item-title">Product ID: {item.productId}</div>
                  <div className="cart-item-info">
                    <span>Item #{item.id}</span>
                    <span>Unit Price: ${item.unitPrice.toFixed(2)}</span>
                    <span>Total: ${item.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span className="quantity-label">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="secondary remove-button" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>Order summary</h3>
            <div className="summary-row">
              <span>Items</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
            <div className="summary-row">
              <span>Estimated tax</span>
              <strong>${(totalAmount * 0.08).toFixed(2)}</strong>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <strong>${(totalAmount * 1.08).toFixed(2)}</strong>
            </div>
            <button className="checkout-button" onClick={checkout}>Checkout now</button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
