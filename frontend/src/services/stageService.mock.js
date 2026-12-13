// Version simulée (étape 3). Pour la tester, importer ce fichier à la place de stageService.js.
import { stages } from "../data/stages.js";
const attendre = (ms = 500) => new Promise((r) => setTimeout(r, ms));
export async function getStages() { await attendre(); return [...stages]; }
export async function getStageById(id) { await attendre(); return stages.find((s) => s.id === Number(id)); }
