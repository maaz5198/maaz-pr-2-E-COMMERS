import React, { useState } from "react";
import apiInstance from "../../api/apiInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [user, setUser] = useState({});
  const navigator = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const { password, confirmPassword } = user;

    if (password !== confirmPassword) {
      toast.error("Password and Confirm Password do not match!");
      return;
    }

    createUser(user);
  };

  const createUser = async (user) => {
    try {
      const { name, email, password } = user;

      await apiInstance.post("/api/user/register", {
        name,
        email,
        password,
      });

      toast.success("Registration completed successfully!");
      navigator("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="container py-5 page-shell">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-5">
          <div className="auth-card p-4 p-md-5">
          <span className="badge badge-soft rounded-pill mb-3">Create account</span>
          <h1 className="h3 fw-bold mb-2">Register</h1>
          <p className="text-muted mb-4">Join the store and start building your cart.</p>
          <form method="post" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control form-control-lg"
                name="name"
                required
                onChange={handleChange}
                value={user.name || ""}
                id="name"
              />
            </div>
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
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
                name="confirmPassword"
                required
                onChange={handleChange}
                value={user.confirmPassword || ""}
                id="confirmPassword"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              Create Account
            </button>
          </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignUp;
