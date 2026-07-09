import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiInstance from "../../api/apiInstance";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await apiInstance.get("/api/users");
        setUsers(data.data || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Unable to load users");
      }
    };
    fetchUsers();
  }, []);

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">Users</h1>
      <div className="table-panel p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="badge badge-soft">{user.role}</span></td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default AdminUsers;
