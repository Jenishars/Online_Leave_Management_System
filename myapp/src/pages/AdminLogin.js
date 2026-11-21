import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/Auth.css";

function AdminLogin() {
  const navigate = useNavigate();

  // ✅ NEW: state for form inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ UPDATED: real login function
  const handleLogin = async (e) => {
    e.preventDefault();

    // basic validation
    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role: "admin", // optional, useful later
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // ✅ Login success → go to admin approval page
      navigate("/admin-approval");
    } catch (err) {
      setError("Server not responding");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
        <h2>Welcome back</h2>
        <p className="sub-text">Please enter your details</p>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" type="submit">
          Log in
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;



