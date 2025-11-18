// services/api.js
// Wrapper functions for JSONPlaceholder API calls.
// Each function returns a promise that resolves to JSON (or throws on network error).

const BASE = "https://jsonplaceholder.typicode.com/users";

export async function getUsers() {
  const resp = await fetch(BASE);
  if (!resp.ok) throw new Error("Failed to fetch users");
  return resp.json();
}

export async function getUserById(id) {
  const resp = await fetch(`${BASE}/${id}`);
  if (!resp.ok) throw new Error("Failed to fetch user");
  return resp.json();
}

export async function createUser(user) {
  const resp = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!resp.ok) throw new Error("Failed to create user");
  return resp.json();
}

export async function updateUser(id, user) {
  const resp = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!resp.ok) throw new Error("Failed to update user");
  return resp.json();
}

export async function deleteUser(id) {
  const resp = await fetch(`${BASE}/${id}`, {
    method: "DELETE",
  });
  // JSONPlaceholder returns empty body for DELETE; treat non-2xx as error
  if (!resp.ok && resp.status !== 200 && resp.status !== 204) throw new Error("Failed to delete user");
  return true;
}