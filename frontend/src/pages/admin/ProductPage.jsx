import { useState, useEffect } from "react";
import { useProductStore } from "../../stores/useProductStore";
import { useCategoryStore } from "../../stores/useCategoryStore";
import { useSubcatStore } from "../../stores/useSubcatStore";
import { useCollectionStore } from "../../stores/useCollectionStore";
import { Plus, Pencil, Trash2, Package, X, Star } from "lucide-react";

export default function ProductPage() {
  const { products, fetchProducts, createProduct, updateProduct, deleteProduct, loading } = useProductStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { subcategories, fetchSubcategories } = useSubcatStore();
  const { collections, fetchCollections } = useCollectionStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "", description: "", price: "", imageUrl: "",
    catId: "", subcatId: "", collectionId: "", stock: "", isFeatured: false,
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSubcategories();
    fetchCollections();
  }, [fetchProducts, fetchCategories, fetchSubcategories, fetchCollections]);

  const resetForm = () => {
    setFormData({
      name: "", description: "", price: "", imageUrl: "",
      catId: "", subcatId: "", collectionId: "", stock: "", isFeatured: false,
    });
    setEditingId(null);
    setShowModal(false);
  };

  const openEdit = (prod) => {
    setFormData({
      name: prod.name,
      description: prod.description || "",
      price: prod.price,
      imageUrl: prod.imageUrl || "",
      catId: prod.catId?._id || prod.catId || "",
      subcatId: prod.subcatId?._id || prod.subcatId || "",
      collectionId: prod.collectionId?._id || prod.collectionId || "",
      stock: prod.stock || 0,
      isFeatured: prod.isFeatured || false,
    });
    setEditingId(prod._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, price: Number(formData.price), stock: Number(formData.stock) };
    // Remove empty optional refs
    if (!payload.subcatId) delete payload.subcatId;
    if (!payload.collectionId) delete payload.collectionId;
    try {
      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }
      resetForm();
    } catch {}
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
    }
  };

  // Filter subcategories by selected category
  const filteredSubcats = formData.catId
    ? subcategories.filter((s) => (s.catId?._id || s.catId) === formData.catId)
    : subcategories;

  // Filter collections by selected subcategory
  const filteredCollections = formData.subcatId
    ? collections.filter((c) => (c.subcatId?._id || c.subcatId) === formData.subcatId)
    : collections;

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-description">Manage your product catalog</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Package size={48} /></div>
          <h3>No products yet</h3>
          <p>Add your first product to start selling.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod._id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{prod.name}</div>
                    {prod.description && (
                      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2, maxWidth: 250, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {prod.description}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className="badge badge-accent">{prod.catId?.name || "—"}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>₹{prod.price}</td>
                  <td>
                    <span className={`badge ${prod.stock > 0 ? "badge-success" : "badge-warning"}`}>
                      {prod.stock > 0 ? prod.stock : "Out of stock"}
                    </span>
                  </td>
                  <td>
                    {prod.isFeatured && <Star size={16} style={{ color: "var(--warning)", fill: "var(--warning)" }} />}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-icon" onClick={() => openEdit(prod)} title="Edit">
                        <Pencil size={16} />
                      </button>
                      <button className="btn-icon danger" onClick={() => handleDelete(prod._id)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && resetForm()}>
          <div className="modal">
            <div className="modal-header">
              <h2 className="modal-title">{editingId ? "Edit Product" : "New Product"}</h2>
              <button className="btn-icon" onClick={resetForm}><X size={18} /></button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  className="form-input"
                  placeholder="Product name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  placeholder="Product description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{ resize: "vertical" }}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price (₹) *</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="0"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-select"
                  value={formData.catId}
                  onChange={(e) => setFormData({ ...formData, catId: e.target.value, subcatId: "", collectionId: "" })}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Subcategory</label>
                  <select
                    className="form-select"
                    value={formData.subcatId}
                    onChange={(e) => setFormData({ ...formData, subcatId: e.target.value, collectionId: "" })}
                  >
                    <option value="">None</option>
                    {filteredSubcats.map((sub) => (
                      <option key={sub._id} value={sub._id}>{sub.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Collection</label>
                  <select
                    className="form-select"
                    value={formData.collectionId}
                    onChange={(e) => setFormData({ ...formData, collectionId: e.target.value })}
                  >
                    <option value="">None</option>
                    {filteredCollections.map((col) => (
                      <option key={col._id} value={col._id}>{col.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  className="form-input"
                  placeholder="https://example.com/image.jpg"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  />
                  <span>Featured Product</span>
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Saving..." : editingId ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
