import { useState } from "react";
const champs = [["titre", 150], ["entreprise", 100], ["ville", 100], ["domaine", 100], ["duree", 50]];
const vide = { titre: "", entreprise: "", ville: "", domaine: "", duree: "", description: "" };

export default function StageForm({ initial, onSave, onCancel }) {
  // On retire id : il est envoyé dans l'URL, pas dans le corps de la requête
  const { id, ...valeurs } = initial ?? {};
  const [form, setForm] = useState({ ...vide, ...valeurs });
  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const envoyer = (e) => { e.preventDefault(); onSave(form, id); };
  const style = "w-full rounded border border-slate-300 p-2";

  return (
    <form onSubmit={envoyer} className="grid gap-2 rounded-lg border bg-white p-4 sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">{id ? "Modifier l'offre" : "Ajouter une offre"}</h2>
      {champs.map(([nom, max]) => (
        <input key={nom} name={nom} placeholder={nom} aria-label={nom} maxLength={max} required value={form[nom]} onChange={changer} className={style} />
      ))}
      <textarea name="description" placeholder="description" aria-label="description" required value={form.description} onChange={changer} className={`${style} sm:col-span-2`} />
      <div className="flex gap-3">
        <button className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer</button>
        <button type="button" onClick={onCancel} className="underline">Annuler</button>
      </div>
    </form>
  );
}
