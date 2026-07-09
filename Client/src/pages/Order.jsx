import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await apiInstance.get("/api/orders");
        setOrders(data.orders || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load orders");
      }
    };
    fetchOrders();
  }, []);

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">My Orders</h1>
      {orders.length === 0 ? (
        <div className="empty-state">No orders yet.</div>
      ) : (
        <div className="table-responsive table-panel p-3">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Order</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>{order.totalQty}</td>
                  <td>${Number(order.totalPrice).toFixed(2)}</td>
                  <td><span className="badge badge-soft">{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

export default Order;
