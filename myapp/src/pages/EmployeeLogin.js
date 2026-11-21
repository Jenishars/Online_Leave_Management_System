import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../components/styles/Auth.css";

function EmployeeLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/employee/login",
        { email, password }
      );

      setMessage(res.data.message);

      localStorage.setItem("employee", JSON.stringify(res.data.employee));

      // redirect after 1.5 seconds
      setTimeout(() => {
        navigate("/employee-dashboard");
      }, 1500);

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p>Please enter your details.</p>

        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Log in
        </button>

        <p className="register-text">
          Don’t have an account?{" "}
          <Link to="/employee-register">Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default EmployeeLogin;