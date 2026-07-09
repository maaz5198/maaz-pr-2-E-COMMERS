import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";
import UserContext from "../../context/user/UserContext";

const defaultAdmin = {
  email: "admin@example.com",
  password: "Admin@123",
};

const AdminLogin = () => {
  const [admin, setAdmin] = useState(defaultAdmin);
  const { login, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      logout();
      const { data } = await apiInstance.post("/api/admin/login", admin);

      if (data.data.user.role !== "admin") {
        toast.error("Please use the user login page for user accounts");
        return;
      }

      login(data.data);
      toast.success("Admin login successful");
      navigate("/admin");
    } catch (error) {
      toast.error(error.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <main className="container py-5 page-shell">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">
          <div className="auth-card p-4 p-md-5">
              <span className="badge badge-soft rounded-pill mb-3">Admin Access</span>
              <h1 className="h3 fw-bold mb-2">Admin Login</h1>
              <p className="text-muted mb-4">Use the predefined admin account to manage products, orders, users and analytics.</p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input className="form-control form-control-lg" type="email" name="email" required value={admin.email} onChange={handleChange} />
                </div>
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input className="form-control form-control-lg" type="password" name="password" required value={admin.password} onChange={handleChange} />
                </div>
                <button className="btn btn-primary btn-lg w-100 rounded-pill" type="submit">
                  Login as Admin
                </button>
              </form>
              <div className="text-center mt-4">
                <Link to="/login">User login</Link>
              </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminLogin;
