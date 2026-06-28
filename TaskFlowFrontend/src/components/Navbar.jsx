import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar">

      <div className="logo">
        📋 TaskFlow
      </div>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </nav>
  );
}

export default Navbar;