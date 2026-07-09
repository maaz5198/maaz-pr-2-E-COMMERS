import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await apiInstance.get("/api/admin/dashboard");
        setDashboard(data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load dashboard");
      }
    };
    fetchDashboard();
  }, []);

  const stats = [
    ["Users", dashboard?.totalUsers || 0],
    ["Products", dashboard?.totalProducts || 0],
    ["Orders", dashboard?.totalOrders || 0],
    ["Revenue", `$${Number(dashboard?.totalRevenue || 0).toFixed(2)}`],
    ["Products in Carts", dashboard?.totalProductsInCarts || 0],
    ["Ordered Products", dashboard?.totalOrderedProducts || 0],
  ];

  return (
    <main className="container py-4 page-shell">
      <div className="hero-panel p-4 mb-4">
        <span className="badge badge-soft rounded-pill mb-2">Control center</span>
        <h1 className="h3 fw-bold mb-1">Admin Dashboard</h1>
        <p className="text-muted mb-0">Track users, products, revenue and order movement at a glance.</p>
      </div>
      <div className="row g-3 mb-4">
        {stats.map(([label, value], index) => (
          <div className="col-sm-6 col-lg-4" key={label}>
            <div className="card dashboard-card border-0 h-100">
              <div className="card-body">
                <span className="stat-icon mb-3">{index + 1}</span>
                <p className="text-muted mb-1">{label}</p>
                <h2 className="h4 fw-bold mb-0">{value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h2 className="h4 mb-3">Recent Orders</h2>
      <div className="table-responsive table-panel p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order</th>
              <th>User</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(dashboard?.recentOrders || []).map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.userId?.name || "User"}</td>
                <td>${Number(order.totalPrice).toFixed(2)}</td>
                <td><span className="badge text-bg-primary">{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default AdminDashboard;
