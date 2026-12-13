const API = `${import.meta.env.VITE_API_URL ?? "http://localhost:3000"}/stages`;

async function requete(url, method = "GET", body) {
  let res;
  try {
    res = await fetch(url, { method, headers: body && { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  } catch {
    throw new Error("Serveur indisponible. Vérifiez que le backend est lancé.");
  }
  if (!res.ok) {
    const erreur = await res.json().catch(() => ({}));
    throw new Error([erreur.message ?? `Erreur ${res.status}`].flat().join(", "));
  }
  return res.json();
}

export const getStages = () => requete(API);
export const getStageById = (id) => requete(`${API}/${id}`);
export const createStage = (stage) => requete(API, "POST", stage);
export const updateStage = (id, stage) => requete(`${API}/${id}`, "PATCH", stage);
export const deleteStage = (id) => requete(`${API}/${id}`, "DELETE");
