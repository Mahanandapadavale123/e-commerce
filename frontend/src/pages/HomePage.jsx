import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCategoryStore } from "../stores/useCategoryStore";
import { useAuthStore } from "../stores/useAuthStore";
import { Sparkles, ArrowRight, FolderOpen } from "lucide-react";

export default function HomePage() {
  const { categories, fetchCategories, loading } = useCategoryStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={14} />
          Welcome to ShopVerse
        </div>
        <h1 className="hero-title">
          Discover Your <span>Perfect Style</span>
        </h1>
        <p className="hero-subtitle">
          Browse our curated collections and find products that match your taste.
          Quality, style, and affordability — all in one place.
        </p>
        <div className="hero-actions">
          {user ? (
            user.role === "admin" && (
              <Link to="/admin/categories" className="btn btn-primary">
                Go to Admin Dashboard <ArrowRight size={18} />
              </Link>
            )
          ) : (
            <>
              <Link to="/signup" className="btn btn-primary">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Sign In
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Browse Categories</h2>
        {loading ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <div className="spinner" style={{ margin: "0 auto" }}></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FolderOpen size={48} />
            </div>
            <h3>No categories yet</h3>
            <p>Categories will appear here once they are added.</p>
          </div>
        ) : (
          <div className="category-grid">
            {categories.map((cat) => (
              <div key={cat._id} className="category-card">
                <div className="category-card-icon">
                  <FolderOpen size={24} />
                </div>
                <div className="category-card-name">{cat.name}</div>
                {cat.description && (
                  <div className="category-card-desc">{cat.description}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
