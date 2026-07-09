import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const CategoryBrowser = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await apiInstance.get("/api/category");
        setCategories(data.categories || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load categories");
      }
    };
    fetchCategories();
  }, []);

  return (
    <main className="container py-4 page-shell">
      <div className="hero-panel p-4 mb-4">
        <span className="badge badge-soft rounded-pill mb-2">Browse collections</span>
        <h1 className="h3 fw-bold mb-1">Categories</h1>
        <p className="text-muted mb-0">Explore product groups and jump into a focused catalog view.</p>
      </div>
      <div className="row g-4">
        {categories.map((category) => (
          <div className="col-sm-6 col-lg-4" key={category._id}>
            <div className="card product-card border-0 h-100">
              <img src={category.image} className="card-img-top product-img" alt={category.name} />
              <div className="card-body">
                <h2 className="h5 fw-bold">{category.name}</h2>
                <Link className="btn btn-outline-primary" to={`/?category=${category._id}`}>
                  View Products
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default CategoryBrowser;
