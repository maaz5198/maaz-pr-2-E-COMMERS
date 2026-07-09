import React, { useContext, useState } from "react";
import apiInstance from "../../api/apiInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import UserContext from "../../context/user/UserContext";

const Login = () => {
  const [user, setUser] = useState({});
  const navigator = useNavigate();
  const { login, logout } = useContext(UserContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    loginUser(user);
  };

  const loginUser = async (user) => {
    try {
      const { email, password } = user;

      logout();
      const { data } = await apiInstance.post("/api/user/login", {
        email,
        password,
      });

      if (data.data.user.role !== "user") {
        toast.error("Please use the admin login page for admin accounts");
        return;
      }

      login(data.data);
      toast.success("Login completed successfully!");
      navigator("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="container py-5 page-shell">
      <div className="row justify-content-center align-items-center">
        <div className="col-md-7 col-lg-5">
          <div className="auth-card p-4 p-md-5">
          <span className="badge badge-soft rounded-pill mb-3">Welcome back</span>
          <h1 className="h3 fw-bold mb-2">User Login</h1>
          <p className="text-muted mb-4">Access your cart, orders and profile.</p>
          <form method="post" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                name="email"
                required
                onChange={handleChange}
                value={user.email || ""}
                id="email"
                aria-describedby="emailHelp"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
                name="password"
                required
                onChange={handleChange}
                value={user.password || ""}
                id="password"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg w-100">
              Login
            </button>
          </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
