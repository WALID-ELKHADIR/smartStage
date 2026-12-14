import { useState } from 'react';

export default function StageForm({ stageInitial, onEnregistrer, onAnnuler }) {
  const [formulaire, setFormulaire] = useState({
    titre: stageInitial?.titre ?? '',
    entreprise: stageInitial?.entreprise ?? '',
    ville: stageInitial?.ville ?? '',
    domaine: stageInitial?.domaine ?? '',
    duree: stageInitial?.duree ?? '',
    description: stageInitial?.description ?? '',
  });

  function handleChange(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onEnregistrer(formulaire);
  }

  const classeChamp = 'rounded-lg border border-slate-300 bg-white px-4 py-2';

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h3 className="mb-4 text-xl font-bold">
        {stageInitial ? "Modifier l'offre" : 'Ajouter une offre'}
      </h3>

      <div className="grid gap-3 sm:grid-cols-2">
        <input name="titre" value={formulaire.titre} onChange={handleChange}
          placeholder="Titre" maxLength={150} required className={classeChamp} />
        <input name="entreprise" value={formulaire.entreprise} onChange={handleChange}
          placeholder="Entreprise" maxLength={100} required className={classeChamp} />
        <input name="ville" value={formulaire.ville} onChange={handleChange}
          placeholder="Ville" maxLength={100} required className={classeChamp} />
        <input name="domaine" value={formulaire.domaine} onChange={handleChange}
          placeholder="Domaine" maxLength={100} required className={classeChamp} />
        <input name="duree" value={formulaire.duree} onChange={handleChange}
          placeholder="Durée (ex : 3 mois)" maxLength={50} required className={classeChamp} />
        <textarea name="description" value={formulaire.description} onChange={handleChange}
          placeholder="Description" required rows={3}
          className={`${classeChamp} sm:col-span-2`} />
      </div>

      <div className="mt-4 flex gap-2">
        <button type="submit"
          className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700">
          Enregistrer
        </button>
        <button type="button" onClick={onAnnuler}
          className="rounded-lg bg-slate-500 px-4 py-2 font-medium text-white hover:bg-slate-600">
          Annuler
        </button>
      </div>
    </form>
  );
}
