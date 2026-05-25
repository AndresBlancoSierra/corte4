const API_URL = "http://127.0.0.1:8000/api";

function getToken() {
  return localStorage.getItem("admin_token");
}

function authHeaders() {
  const token = getToken();
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export async function obtenerSolicitudes() {
  const response = await fetch(`${API_URL}/solicitudes`, {
    headers: { Accept: "application/json", ...authHeaders() },
  });
  return response.json();
}

export async function crearSolicitud(data) {
  const response = await fetch(`${API_URL}/solicitudes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function loginAdmin(data) {
  const response = await fetch(`${API_URL}/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function actualizarSolicitud(id, data) {
  const response = await fetch(`${API_URL}/solicitudes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function eliminarSolicitud(id) {
  const response = await fetch(`${API_URL}/solicitudes/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      ...authHeaders(),
    },
  });
  return response.json();
}

export async function obtenerUsuarios() {
  const response = await fetch(`${API_URL}/admin/usuarios`, {
    headers: { Accept: "application/json", ...authHeaders() },
  });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  return response.json();
}

export async function crearUsuario(data) {
  const response = await fetch(`${API_URL}/admin/usuarios`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  return response.json();
}

export async function actualizarUsuario(id, data) {
  const response = await fetch(`${API_URL}/admin/usuarios/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function eliminarUsuario(id) {
  const response = await fetch(`${API_URL}/admin/usuarios/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      ...authHeaders(),
    },
  });
  return response.json();
}
