import { useState, useEffect } from "react";
import { useCollectionStore } from "../../stores/useCollectionStore";
import { useSubcatStore } from "../../stores/useSubcatStore";
import { Plus, Pencil, Trash2, Archive, X } from "lucide-react";

export default function CollectionPage() {
  const { collections, fetchCollections, createCollection, updateCollection, deleteCollection, loading } = useCollectionStore();
  const { subcategories, fetchSubcategories } = useSubcatStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", imageUrl: "", subcatId: "" });

  useEffect(() => {
    fetchCollections();
    fetchSubcategories();
  }, [fetchCollections, fetchSubcategories]);

  const resetForm = () => {
    setFormData({ name: "", description: "", imageUrl: "", subcatId: "" });
    setEditingId(null);
    setShowModal(false);
  };

  const openEdit = (col) => {
    setFormData({
      name: col.name,
      description: col.description || "",
      imageUrl: col.imageUrl || "",
      subcatId: col.subcatId?._id || col.subcatId || "",
    });
    setEditingId(col._id);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateCollection(editingId, formData);
      } else {
        await createCollection(formData);
      }
      resetForm();
    } catch {}
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this collection?")) {
      await deleteCollection(id);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Collections</h1>
          <p className="page-description">Manage product collections</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Collection
        </button>
      </div>

      {collections.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Archive size={48} /></div>
          <h3>No collections yet</h3>
          <p>Create your first collection to get started.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Subcategory</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {collections.map((col) => (
                <tr key={col._id}>
                  <td style={{ fontWeight: 600 }}>{col.name}</td>
                  <td>
                    <span className="badge badge-accent">
                      {col.subcatId?.name || "—"}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{col.description || "—"}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-icon" onClick={() => openEdit(col)} title="Edit">
                        <Pencil size={16} />
                      </button>
                      <button className="btn-icon danger" onClick={() => handleDelete(col._id)} title="Delete">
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
              <h2 className="modal-title">{editingId ? "Edit Collection" : "New Collection"}</h2>
              <button className="btn-icon" onClick={resetForm}><X size={18} /></button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Subcategory *</label>
                <select
                  className="form-select"
                  value={formData.subcatId}
                  onChange={(e) => setFormData({ ...formData, subcatId: e.target.value })}
                  required
                >
                  <option value="">Select a subcategory</option>
                  {subcategories.map((sub) => (
                    <option key={sub._id} value={sub._id}>{sub.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  className="form-input"
                  placeholder="Collection name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  placeholder="Collection description"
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
