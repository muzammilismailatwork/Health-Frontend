import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // ✅ 1. Signup user
      const res = await axios.post("http://localhost:5000/api/user/signup", {
        name,
        email,
        password,
      });

      if (res.data.message === "User registered successfully") {
        setSuccess("Signup successful! Logging you in...");
      }

      // ✅ 2. Auto login user
      const loginRes = await axios.post("http://localhost:5000/api/user/login", {
        email,
        password,
      });

      // ✅ 3. Save token + name
      login(loginRes.data.token);
      localStorage.setItem("userName", loginRes.data.user.name);
      localStorage.setItem("userEmail", loginRes.data.user.email);

      // ✅ 4. Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Signup failed. Try again.");
      }
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn-primary">
          Signup
        </button>
      </form>
    </div>
  );
}
