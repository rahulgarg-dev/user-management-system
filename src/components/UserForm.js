import React, { useEffect, useState } from "react";

/**
 * UserForm - used for create and edit.
 * Props:
 *  - selectedUser: if present, form goes into edit mode and pre-fills fields
 *  - onCreate: function(formData) -> called when creating new user
 *  - onUpdate: function(id, formData) -> called when updating existing user
 *  - onCancel: function() -> optional to cancel editing
 */
export default function UserForm({ selectedUser = null, onCreate, onUpdate, onCancel }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // When selectedUser changes, populate the form (edit mode)
  useEffect(() => {
    if (selectedUser) {
      setForm({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        phone: selectedUser.phone || "",
      });
      setError("");
    } else {
      setForm({ name: "", email: "", phone: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // basic validation
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and Email are required.");
      return;
    }

    setSaving(true);
    try {
      if (selectedUser) {
        // update mode
        await onUpdate(selectedUser.id, form);
      } else {
        // create mode
        await onCreate(form);
      }
      // reset form only after success (Users page will refresh list)
      if (!selectedUser) setForm({ name: "", email: "", phone: "" });
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card form-card">
      <h3>{selectedUser ? "Edit User" : "Create User"}</h3>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Full name" required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@example.com" required />
        </label>

        <label>
          Phone
          <input name="phone" type="text" value={form.phone} onChange={handleChange} placeholder="Phone number" />
        </label>

        {error && <div className="error-box">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? (selectedUser ? "Updating..." : "Creating...") : (selectedUser ? "Update" : "Create")}
          </button>

          {selectedUser ? (
            <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          ) : null}
        </div>
      </form>
    </div>
  );
}