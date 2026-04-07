import { useState, useEffect } from "react";
import { useSubcatStore } from "../../stores/useSubcatStore";
import { useCategoryStore } from "../../stores/useCategoryStore";
import { Plus, Pencil, Trash2, Layers, X } from "lucide-react";

export default function SubcategoryPage() {
  const { subcategories, fetchSubcategories, createSubcategory, updateSubcategory, deleteSubcategory, loading } = useSubcatStore();
  const { categories, fetchCategories } = useCategoryStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", imageUrl: "", catId: "" });

  useEffect(() => {
    fetchSubcategories();
    fetchCategories();
  }, [fetchSubcategories, fetchCategories]);

  const resetForm = () => {
    setFormData({ name: "", description: "", imageUrl: "", catId: "" });
    setEditingId(null);
    setShowModal(false);
  };

  const openEdit = (sub) => {
    setFormData({
      name: sub.name,
      description: sub.description || "",
      imageUrl: sub.imageUrl || "",
      catId: sub.catId?._id || sub.catId || "",
    });
    setEditingId(sub._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateSubcategory(editingId, formData);
      } else {
        await createSubcategory(formData);
      }
      resetForm();
    } catch {}
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subcategory?")) {
      await deleteSubcategory(id);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Subcategories</h1>
          <p className="page-description">Manage product subcategories</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Subcategory
        </button>
      </div>

      {subcategories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Layers size={48} /></div>
          <h3>No subcategories yet</h3>
          <p>Create your first subcategory to get started.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subcategories.map((sub) => (
                <tr key={sub._id}>
                  <td style={{ fontWeight: 600 }}>{sub.name}</td>
                  <td>
                    <span className="badge badge-accent">
                      {sub.catId?.name || "—"}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{sub.description || "—"}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-icon" onClick={() => openEdit(sub)} title="Edit">
                        <Pencil size={16} />
                      </button>
                      <button className="btn-icon danger" onClick={() => handleDelete(sub._id)} title="Delete">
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
              <h2 className="modal-title">{editingId ? "Edit Subcategory" : "New Subcategory"}</h2>
              <button className="btn-icon" onClick={resetForm}><X size={18} /></button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Parent Category *</label>
                <select
                  className="form-select"
                  value={formData.catId}
                  onChange={(e) => setFormData({ ...formData, catId: e.target.value })}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  className="form-input"
                  placeholder="Subcategory name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  placeholder="Subcategory description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{ resize: "vertical" }}
                />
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
