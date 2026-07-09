import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await apiInstance.get("/api/admin/dashboard");
        setAnalytics(data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load analytics");
      }
    };
    fetchAnalytics();
  }, []);

  const rows = [
    ["Registered users", analytics?.totalUsers || 0],
    ["Products", analytics?.totalProducts || 0],
    ["Orders", analytics?.totalOrders || 0],
    ["Products currently in carts", analytics?.totalProductsInCarts || 0],
    ["Ordered product quantity", analytics?.totalOrderedProducts || 0],
    ["Revenue", `$${Number(analytics?.totalRevenue || 0).toFixed(2)}`],
  ];

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">Analytics</h1>
      <div className="row g-3">
        {rows.map(([label, value], index) => (
          <div className="col-md-6 col-xl-4" key={label}>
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
    </main>
  );
};

export default AdminAnalytics;
