import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";
import loginImage from "../assets/login.png";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      alert(res.data.message);

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Left Section */}
        <div className="login-left">

          <h1>Create Account 🚀</h1>

          <p className="subtitle">
            Join TaskFlow and manage your projects easily.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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
              {loading ? "Registering..." : "🚀 Register"}
            </button>

          </form>

          <div className="signup-link">
            Already have an account?{" "}
            <Link to="/">Login</Link>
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
            Plan your work,
            organize your boards,
            complete tasks faster.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Register;