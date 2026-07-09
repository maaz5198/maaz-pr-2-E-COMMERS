import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const { data } = await apiInstance.get("/api/admin/orders");
    setOrders(data.orders || []);
  };

  useEffect(() => {
    fetchOrders().catch((error) => toast.error(error.response?.data?.message || "Unable to load orders"));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await apiInstance.patch(`/api/admin/orders/${id}/status`, { status });
      toast.success("Order status updated");
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update status");
    }
  };

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">Admin Orders</h1>
      <div className="table-responsive table-panel p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order</th>
              <th>User</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.userId?.name || "User"}</td>
                <td>{order.totalQty}</td>
                <td>${Number(order.totalPrice).toFixed(2)}</td>
                <td>
                  <select className="form-select" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default AdminOrders;
