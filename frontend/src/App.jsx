import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import StageCard from "./components/StageCard.jsx";
import StageForm from "./components/StageForm.jsx";
import * as api from "./services/stageService.js";

export default function App() {
  const [stages, setStages] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [filtres, setFiltres] = useState({ titre: "", ville: "" });
  const [selection, setSelection] = useState(null);
  const [edition, setEdition] = useState(null); // null : formulaire fermé

  // Exécute une opération et affiche l'erreur éventuelle
  async function executer(operation) {
    setErreur("");
    try { await operation(); } catch (e) { setErreur(e.message); }
  }
  const charger = () => executer(async () => setStages(await api.getStages()));

  useEffect(() => { charger().finally(() => setChargement(false)); }, []);

  const voirDetails = (id) => executer(async () => setSelection(await api.getStageById(id)));

  const enregistrer = (form, id) => executer(async () => {
    if (id) await api.updateStage(id, form);
    else await api.createStage(form);
    setEdition(null);
    setSelection(null);
    await charger();
  });

  const supprimer = (stage) => {
    if (!window.confirm(`Supprimer « ${stage.titre} » ?`)) return;
    executer(async () => {
      await api.deleteStage(stage.id);
      setSelection(null);
      await charger();
    });
  };

  const villes = [...new Set(stages.map((s) => s.ville))];
  const resultats = stages.filter((s) =>
    s.titre.toLowerCase().includes(filtres.titre.toLowerCase()) && (!filtres.ville || s.ville === filtres.ville));
  const style = "rounded border border-slate-300 bg-white p-2";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-5xl space-y-4 p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input className={`${style} flex-1`} placeholder="Rechercher par titre" value={filtres.titre} onChange={(e) => setFiltres({ ...filtres, titre: e.target.value })} />
          <select className={style} value={filtres.ville} onChange={(e) => setFiltres({ ...filtres, ville: e.target.value })}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => <option key={v}>{v}</option>)}
          </select>
          <button className={style} onClick={() => setFiltres({ titre: "", ville: "" })}>Réinitialiser</button>
          <button className="rounded bg-teal-700 px-4 py-2 text-white" onClick={() => setEdition({})}>Ajouter une offre</button>
        </div>

        {erreur && <p role="alert" className="rounded bg-red-100 p-3 text-red-800">{erreur}</p>}
        {edition && <StageForm key={edition.id ?? "nouveau"} initial={edition} onSave={enregistrer} onCancel={() => setEdition(null)} />}
        {selection && (
          <section className="rounded-lg border-2 border-teal-700 bg-white p-4">
            <h2 className="text-xl font-bold">{selection.titre}</h2>
            <p>{selection.entreprise}, {selection.ville} ({selection.domaine}, {selection.duree})</p>
            <p className="mt-2 whitespace-pre-line">{selection.description}</p>
            <button className="mt-3 underline" onClick={() => setSelection(null)}>Fermer</button>
          </section>
        )}

        {chargement ? <p>Chargement des offres...</p> : (
          <>
            <p>{resultats.length} résultat(s)</p>
            {resultats.length === 0 && <p>Aucune offre ne correspond.</p>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {resultats.map((s) => <StageCard key={s.id} stage={s} onDetails={voirDetails} onEdit={setEdition} onDelete={supprimer} />)}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
