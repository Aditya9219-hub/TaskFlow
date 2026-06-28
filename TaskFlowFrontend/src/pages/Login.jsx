import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";
import loginImage from "../assets/login.png";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful ✅");

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Left Section */}
        <div className="login-left">

          <h1>Welcome Back 👋</h1>

          <p className="subtitle">
            Login to your TaskFlow account
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "🚀 Login"}
            </button>

          </form>

          <div className="signup-link">
            Don't have an account?{" "}
            <Link to="/register">
              Sign Up
            </Link>
          </div>

        </div>

        {/* Right Section */}
        <div className="login-right">

          <img
            src={loginImage}
            alt="TaskFlow"
            className="login-image"
          />

          <h2>TaskFlow</h2>

          <p>
            Organize your tasks,
            manage projects,
            and boost your productivity.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;