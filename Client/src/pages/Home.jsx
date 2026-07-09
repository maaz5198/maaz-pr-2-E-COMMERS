import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";
import { getImageUrl } from "../utils/imageUrl";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", category: "" });

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.category) params.append("category", filters.category);
      const { data } = await apiInstance.get(`/api/product?${params.toString()}`);
      setProducts(data.products || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchCategories = async () => {
    try {
      const { data } = await apiInstance.get("/api/category");
      setCategories(data.categories || []);
    } catch {
      setCategories([]);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <main className="container py-4 page-shell">
      <section className="hero-panel p-4 p-lg-5 mb-4">
        <div className="row align-items-center g-4 position-relative">
          <div className="col-lg-7">
            <span className="badge badge-soft rounded-pill mb-3">New season collection</span>
            <h1 className="display-6 fw-bold mb-3">Shop smarter with curated everyday essentials.</h1>
            <p className="text-muted mb-0">Discover fresh products, compare categories, and move quickly from browsing to checkout.</p>
          </div>
          <div className="col-lg-5">
            <div className="row g-3">
              <div className="col-sm-6">
                <input
                  className="form-control"
                  placeholder="Search products"
                  value={filters.search}
                  onChange={(e) => setFilters((current) => ({ ...current, search: e.target.value }))}
                />
              </div>
              <div className="col-sm-6">
                <select
                  className="form-select"
                  value={filters.category}
                  onChange={(e) => setFilters((current) => ({ ...current, category: e.target.value }))}
                >
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h3 fw-bold mb-1">Featured Products</h2>
          <p className="text-muted mb-0">Responsive cards with live stock and category details.</p>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">No products found.</div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-sm-6 col-lg-4" key={product._id}>
              <div className="card h-100 product-card border-0">
                <img src={getImageUrl(product.image)} className="card-img-top product-img" alt={product.name} />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between gap-2">
                    <h3 className="h5 card-title fw-bold">{product.name}</h3>
                    <span className="badge badge-soft align-self-start">{product.category?.name || "General"}</span>
                  </div>
                  <p className="card-text text-muted">{product.description}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <strong className="fs-5">${Number(product.price).toFixed(2)}</strong>
                    <Link className="btn btn-primary btn-sm px-3" to={`/products/${product._id}`}>
                      View
                    </Link>
                  </div>
                  <small className="text-muted mt-2">Stock: {product.stock}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;
