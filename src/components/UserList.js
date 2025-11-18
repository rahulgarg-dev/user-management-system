import React from "react";

/**
 * UserList - displays a table/list of users with actions: Edit, Delete.
 * Props:
 *  - users: array of user objects { id, name, email, phone }
 *  - onEdit: function(user) called when Edit clicked
 *  - onDelete: function(id) called when Delete clicked
 */
export default function UserList({ users = [], onEdit, onDelete }) {
  if (!users || users.length === 0) {
    return <div className="card">No users available.</div>;
  }

  return (
    <div className="card">
      <h3>Users</h3>
      <div className="table-wrap">
        <table className="user-table">
          <thead>
            <tr>
              <th style={{width: '35%'}}>Name</th>
              <th style={{width: '30%'}}>Email</th>
              <th style={{width: '20%'}}>Phone</th>
              <th style={{width: '15%'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>
                  <button className="btn small" onClick={() => onEdit(u)}>Edit</button>
                  <button
                    className="btn small danger"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete this user?")) {
                        onDelete(u.id);
                      }
                    }}
                    style={{ marginLeft: 8 }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}