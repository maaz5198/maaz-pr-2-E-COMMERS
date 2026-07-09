import React, { useContext } from "react";
import UserContext from "../../context/user/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  return (
    <main className="container py-4 page-shell">
      <h1 className="h3 fw-bold mb-4">Profile</h1>
      <div className="auth-card p-4">
          <p className="mb-2"><strong>Name:</strong> {user?.name}</p>
          <p className="mb-2"><strong>Email:</strong> {user?.email}</p>
          <p className="mb-0"><strong>Role:</strong> <span className="badge badge-soft">{user?.role}</span></p>
      </div>
    </main>
  );
};

export default Profile;
