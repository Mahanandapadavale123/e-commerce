import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import {
  ShoppingBag,
  LogOut,
  LogIn,
  UserPlus,
  LayoutDashboard,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <ShoppingBag size={20} style={{ marginRight: 6, verticalAlign: "middle" }} />
          ShopVerse
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>

          {user && user.role === "admin" && (
            <Link to="/admin/categories" className="nav-link">
              <LayoutDashboard size={16} />
              Admin
            </Link>
          )}

          {user ? (
            <div className="nav-user">
              <div className="nav-user-info">
                <div className="nav-user-name">{user.username}</div>
                <div className="nav-user-role">{user.role}</div>
              </div>
              <button className="nav-link" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <LogIn size={16} />
                Login
              </Link>
              <Link to="/signup" className="nav-link nav-link-accent">
                <UserPlus size={16} />
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
