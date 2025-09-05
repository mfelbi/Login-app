import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Menghapus token dari localStorage
    localStorage.removeItem("token");
    // Redirect ke halaman login setelah logout
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Hello World</h1>
      <button onClick={handleLogout} className="btn btn-danger">
        Logout
      </button>
    </div>
  );
};

export default HomePage;
