export default function StageCard({ stage, onDetails, onEdit, onDelete }) {
  const action = (fn) => (e) => { e.stopPropagation(); fn(stage); };
  return (
    <article onClick={() => onDetails(stage.id)} className="cursor-pointer rounded-lg border border-slate-200 bg-white p-4 hover:border-teal-600">
      <h2 className="font-semibold text-lg">{stage.titre}</h2>
      <p className="text-slate-600">{stage.entreprise}, {stage.ville}</p>
      <p className="text-sm text-slate-500">{stage.domaine} | {stage.duree}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <button onClick={action(() => onDetails(stage.id))} className="rounded bg-teal-700 px-3 py-1 text-white">Voir les détails</button>
        <button onClick={action(onEdit)} className="text-teal-800 underline">Modifier</button>
        <button onClick={action(onDelete)} className="text-red-700 underline">Supprimer</button>
      </div>
    </article>
  );
}
