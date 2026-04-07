import { NavLink, Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "../../stores/useAuthStore";
import { FolderOpen, Layers, Archive, Package, LayoutDashboard } from "lucide-react";

export default function AdminLayout() {
  const { user } = useAuthStore();

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">
          <LayoutDashboard size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />
          Admin Panel
        </div>
        <NavLink
          to="/admin/categories"
          className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
        >
          <FolderOpen size={18} /> Categories
        </NavLink>
        <NavLink
          to="/admin/subcategories"
          className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
        >
          <Layers size={18} /> Subcategories
        </NavLink>
        <NavLink
          to="/admin/collections"
          className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
        >
          <Archive size={18} /> Collections
        </NavLink>
        <NavLink
          to="/admin/products"
          className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
        >
          <Package size={18} /> Products
        </NavLink>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
