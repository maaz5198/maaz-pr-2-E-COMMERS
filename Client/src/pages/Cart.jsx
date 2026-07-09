import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const Cart = () => {
  const [cart, setCart] = useState({ items: [], totalQty: 0, totalPrice: 0 });
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const { data } = await apiInstance.get("/api/cart");
      setCart(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQty = async (id, qty) => {
    try {
      const { data } = await apiInstance.patch(`/api/cart/${id}`, { qty });
      setCart(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update cart");
    }
  };

  const removeItem = async (id) => {
    try {
      const { data } = await apiInstance.delete(`/api/cart/${id}`);
      setCart(data.data);
      toast.success("Item removed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to remove item");
    }
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    try {
      await apiInstance.post("/api/orders", { shippingAddress });
      toast.success("Order placed successfully");
      navigate("/orders");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to place order");
    }
  };

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">Shopping Cart</h1>
      {cart.items.length === 0 ? (
        <div className="empty-state">
          Your cart is empty. <Link to="/">Continue shopping</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="table-responsive table-panel p-3">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => (
                    <tr key={item._id}>
                      <td>{item.productId?.name}</td>
                      <td>${Number(item.productId?.price || 0).toFixed(2)}</td>
                      <td>
                        <input
                          className="form-control"
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) => updateQty(item._id, Number(e.target.value))}
                        />
                      </td>
                      <td>${Number((item.productId?.price || 0) * item.qty).toFixed(2)}</td>
                      <td>
                        <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => removeItem(item._id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card dashboard-card border-0">
              <div className="card-body">
                <h2 className="h5 fw-bold">Order Summary</h2>
                <p className="mb-1">Items: {cart.totalQty}</p>
                <p className="fw-bold fs-4 text-primary">Total: ${Number(cart.totalPrice).toFixed(2)}</p>
                <form onSubmit={placeOrder}>
                  {["fullName", "phone", "address", "city", "postalCode"].map((field) => (
                    <div className="mb-2" key={field}>
                      <input
                        className="form-control"
                        required
                        placeholder={field.replace(/([A-Z])/g, " $1")}
                        value={shippingAddress[field]}
                        onChange={(e) => setShippingAddress((current) => ({ ...current, [field]: e.target.value }))}
                      />
                    </div>
                  ))}
                  <button className="btn btn-primary w-100" type="submit">
                    Place Order
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Cart;
