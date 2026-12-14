export default function StageCard({ stage, onVoirDetails, onModifier, onSupprimer }) {
  return (
    <article
      onClick={() => onVoirDetails(stage.id)}
      className="cursor-pointer rounded-xl border border-slate-200 bg-white p-5
                 shadow-sm transition hover:shadow-md"
    >
      <h3 className="text-lg font-semibold text-slate-900">{stage.titre}</h3>
      <p className="mt-2 text-sm text-slate-600">
        {stage.entreprise} — {stage.ville}
      </p>
      <p className="mt-2 text-sm">{stage.domaine}</p>
      <p className="mt-1 text-sm">Durée : {stage.duree}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onVoirDetails(stage.id);
          }}
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium
                     text-white hover:bg-blue-800"
        >
          Voir les détails
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onModifier(stage);
          }}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium
                     text-white hover:bg-amber-600"
        >
          Modifier
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSupprimer(stage.id);
          }}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium
                     text-white hover:bg-red-700"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
