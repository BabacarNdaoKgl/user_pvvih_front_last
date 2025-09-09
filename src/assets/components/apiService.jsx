const BASE_URL = 'http://localhost:9090/api';

export async function apiGet(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) throw new Error(`Erreur GET ${path} : ${response.status}`);
  return await response.json();
}

export async function apiPost(path, body) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Erreur POST ${path} : ${response.status}`);
  return await response.json();
}

export async function apiPut(path, body) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Erreur PUT ${path} : ${response.status}`);
  return await response.json();
}

export async function apiDelete(path) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error(`Erreur DELETE ${path} : ${response.status}`);
}

// Ajoute ces fonctions spécifiques ici
export async function getAllPatients() {
  return apiGet('/patients'); // adapte le chemin selon ton backend
}

export async function getAllDoctors() {
  return apiGet('/doctors'); // adapte le chemin selon ton backend
}
