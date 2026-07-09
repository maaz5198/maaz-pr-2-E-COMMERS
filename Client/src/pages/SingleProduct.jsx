import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";
import UserContext from "../../context/user/UserContext";
import { getImageUrl } from "../utils/imageUrl";

const SingleProduct = () => {
  const { id } = useParams();
  const { isAuthenticated } = useContext(UserContext);
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await apiInstance.get(`/api/product/${id}`);
        setProduct(data.product);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    try {
      await apiInstance.post("/api/cart", { productId: product._id, qty });
      toast.success("Product added to cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add product to cart");
    }
  };

  if (loading) return <div className="container py-4"><div className="empty-state">Loading product...</div></div>;
  if (!product) return <div className="container py-4"><div className="empty-state">Product not found.</div></div>;

  return (
    <main className="container py-4 page-shell">
      <div className="hero-panel p-3 p-lg-4">
      <div className="row g-4 align-items-center position-relative">
        <div className="col-md-6">
          <img src={getImageUrl(product.image)} alt={product.name} className="img-fluid rounded-4 border product-img w-100" />
        </div>
        <div className="col-md-6">
          <span className="badge badge-soft rounded-pill mb-3">{product.category?.name || "General"}</span>
          <h1 className="display-6 fw-bold">{product.name}</h1>
          <p className="lead fw-bold text-primary">${Number(product.price).toFixed(2)}</p>
          <p className="text-muted">{product.description}</p>
          <p className="text-muted">Stock: {product.stock}</p>
          <div className="d-flex gap-2 align-items-center mb-3">
            <input
              type="number"
              min="1"
              max={product.stock || 1}
              className="form-control"
              style={{ maxWidth: "120px" }}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            {isAuthenticated ? (
              <button className="btn btn-primary px-4" type="button" onClick={addToCart} disabled={product.stock < 1}>
                Add to Cart
              </button>
            ) : (
              <Link className="btn btn-primary px-4" to="/login">
                Login to Buy
              </Link>
            )}
          </div>
          <Link className="btn btn-outline-primary" to="/">
            Back to Products
          </Link>
        </div>
      </div>
      </div>
    </main>
  );
};

export default SingleProduct;
