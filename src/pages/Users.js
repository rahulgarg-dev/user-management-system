import React, { useEffect, useState } from "react";
import {
  getUsers,
  createUser as apiCreateUser,
  updateUser as apiUpdateUser,
  deleteUser as apiDeleteUser,
} from "../services/api";

import Spinner from "../components/Spinner";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";

/**
 * Users page - central place that manages user list and passes handlers to components
 */
export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null); // for edit mode

  // Fetch users from API
  const loadUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getUsers();
      // Keep only required fields: id, name, email, phone
      const mapped = data.map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone }));
      setUsers(mapped);
    } catch (err) {
      setError(err?.message || "Unable to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Create user: call API then update local state
  const handleCreate = async (formData) => {
    try {
      // Call API (will return object but won't persist on server)
      const created = await apiCreateUser(formData);
      // Add to local state (use Date.now for unique id locally)
      const localUser = { id: Date.now(), name: created.name || formData.name, email: created.email || formData.email, phone: created.phone || formData.phone };
      setUsers(prev => [localUser, ...prev]);
    } catch (err) {
      throw new Error(err?.message || "Create failed");
    }
  };

  // Set selected user for editing
  const handleEdit = (user) => {
    setSelectedUser(user);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Update user: call API then update local state
  const handleUpdate = async (id, formData) => {
    try {
      await apiUpdateUser(id, formData);
      // Update local list
      setUsers(prev => prev.map(u => (String(u.id) === String(id) ? { ...u, ...formData } : u)));
      setSelectedUser(null);
    } catch (err) {
      throw new Error(err?.message || "Update failed");
    }
  };

  // Cancel editing
  const handleCancel = () => setSelectedUser(null);

  // Delete user: call API then refresh state
  const handleDelete = async (id) => {
    try {
      await apiDeleteUser(id);
      // Remove from local state
      setUsers(prev => prev.filter(u => String(u.id) !== String(id)));
    } catch (err) {
      setError(err?.message || "Delete failed");
    }
  };

  return (
    <div>
      {loading && <Spinner />}
      {!loading && error && <div className="error-box">{error}</div>}

      <div className="users-page">
        {/* Form (create or edit) */}
        <UserForm
          selectedUser={selectedUser}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onCancel={handleCancel}
        />

        {/* Users list */}
        <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
}