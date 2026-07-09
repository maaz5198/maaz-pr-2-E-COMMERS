import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const emptyCategory = { name: "", image: "" };

const Categories = () => {
  const [category, setCategory] = useState(emptyCategory);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState("");

  const fetchCategories = async () => {
    const { data } = await apiInstance.get("/api/category");
    setCategories(data.categories || []);
  };

  useEffect(() => {
    fetchCategories().catch((error) => toast.error(error.response?.data?.message || "Unable to load categories"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiInstance.patch(`/api/category/${editingId}`, category);
        toast.success("Category updated");
      } else {
        await apiInstance.post("/api/category", category);
        toast.success("Category added");
      }
      setCategory(emptyCategory);
      setEditingId("");
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save category");
    }
  };

  const editCategory = (item) => {
    setEditingId(item._id);
    setCategory({ name: item.name, image: item.image });
  };

  const deleteCategory = async (id) => {
    try {
      await apiInstance.delete(`/api/category/${id}`);
      toast.success("Category deleted");
      fetchCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete category");
    }
  };

  return (
    <main className="container py-4 page-shell">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="auth-card p-4">
          <h1 className="h3 fw-bold mb-3">{editingId ? "Edit Category" : "Add Category"}</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input className="form-control" required value={category.name} onChange={(e) => setCategory((current) => ({ ...current, name: e.target.value }))} />
            </div>
            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input className="form-control" required value={category.image} onChange={(e) => setCategory((current) => ({ ...current, image: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit">{editingId ? "Update" : "Add"}</button>
            {editingId && (
              <button className="btn btn-outline-secondary ms-2" type="button" onClick={() => { setEditingId(""); setCategory(emptyCategory); }}>
                Cancel
              </button>
            )}
          </form>
          </div>
        </div>
        <div className="col-lg-8">
          <h2 className="h4 fw-bold mb-3">Categories</h2>
          <div className="table-responsive table-panel p-3">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Image</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {categories.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.image}</td>
                    <td>
                      <button className="btn btn-outline-primary btn-sm me-2" type="button" onClick={() => editCategory(item)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => deleteCategory(item._id)}>Delete</button>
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

export default Categories;
