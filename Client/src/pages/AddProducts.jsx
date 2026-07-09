import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";
import { getImageUrl } from "../utils/imageUrl";

const emptyProduct = { name: "", price: "", description: "", image: "", category: "", stock: "" };

const AddProducts = () => {
  const [product, setProduct] = useState(emptyProduct);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState("");
  const imageInputRef = useRef(null);

  const fetchProducts = async () => {
    const { data } = await apiInstance.get("/api/product");
    setProducts(data.products || []);
  };

  const fetchCategories = async () => {
    const { data } = await apiInstance.get("/api/category");
    setCategories(data.categories || []);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview(getImageUrl(product.image));
      return undefined;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile, product.image]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files?.[0] || null);
  };

  const clearForm = () => {
    setProduct(emptyProduct);
    setImageFile(null);
    setEditingId("");
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const imageUrl = product.image.trim();

    if (!imageFile && !imageUrl) {
      toast.error("Please paste an image URL or choose an image file");
      return;
    }

    try {
      const payload = new FormData();
      payload.append("name", product.name);
      payload.append("price", Number(product.price));
      payload.append("description", product.description);
      payload.append("stock", Number(product.stock));
      payload.append("category", product.category || "");
      if (imageFile) {
        payload.append("image", imageFile);
      } else if (imageUrl) {
        payload.append("image", imageUrl);
      }

      if (editingId) {
        await apiInstance.patch(`/api/product/${editingId}`, payload);
        toast.success("Product updated");
      } else {
        await apiInstance.post("/api/product", payload);
        toast.success("Product added");
      }

      clearForm();
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save product");
    }
  };

  const editProduct = (item) => {
    setEditingId(item._id);
    setImageFile(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
    setProduct({
      name: item.name,
      price: item.price,
      description: item.description,
      image: item.image,
      category: item.category?._id || "",
      stock: item.stock,
    });
  };

  const deleteProduct = async (id) => {
    try {
      await apiInstance.delete(`/api/product/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete product");
    }
  };

  return (
    <main className="container py-4 page-shell">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="auth-card p-4">
          <h1 className="h3 fw-bold mb-3">{editingId ? "Edit Product" : "Add Product"}</h1>
          <form onSubmit={handleSubmit}>
            {["name", "price", "stock"].map((field) => (
              <div className="mb-3" key={field}>
                <label className="form-label text-capitalize">{field}</label>
                <input
                  className="form-control"
                  name={field}
                  type={field === "price" || field === "stock" ? "number" : "text"}
                  required
                  value={product[field]}
                  onChange={handleChange}
                />
              </div>
            ))}
            <div className="mb-3">
              <label className="form-label">Image</label>
              <input
                className="form-control mb-2"
                name="image"
                type="url"
                placeholder="Paste image URL"
                value={product.image}
                onChange={handleChange}
              />
              <input
                ref={imageInputRef}
                className="form-control"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
              />
              <small className="text-muted d-block mt-1">
                Paste an image URL or choose a file to upload. A selected file is used first.
              </small>
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="img-fluid rounded border mt-2 product-img w-100"
                />
              )}
              {editingId && product.image && !imageFile && (
                <small className="text-muted d-block mt-1">
                  Current image will stay unless you choose a new file.
                </small>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select className="form-select" name="category" value={product.category} onChange={handleChange}>
                <option value="">No category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>{category.name}</option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea className="form-control" name="description" required rows="4" value={product.description} onChange={handleChange} />
            </div>
            <button className="btn btn-primary" type="submit">{editingId ? "Update" : "Add"}</button>
            {editingId && (
              <button className="btn btn-outline-secondary ms-2" type="button" onClick={clearForm}>
                Cancel
              </button>
            )}
          </form>
          </div>
        </div>
        <div className="col-lg-8">
          <h2 className="h4 fw-bold mb-3">Products</h2>
          <div className="table-responsive table-panel p-3">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td>{item.stock}</td>
                    <td>{item.category?.name || "General"}</td>
                    <td>
                      <button className="btn btn-outline-primary btn-sm me-2" type="button" onClick={() => editProduct(item)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => deleteProduct(item._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AddProducts;
