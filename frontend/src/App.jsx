import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import StageForm from './components/StageForm';
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage,
} from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [stageSelectionne, setStageSelectionne] = useState(null);
  const [erreurAction, setErreurAction] = useState('');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [stageAModifier, setStageAModifier] = useState(null);

  // Chargement des offres au montage du composant (comme dans le TP1)
  useEffect(() => {
    async function chargerStages() {
      try {
        setStages(await getStages());
      } catch {
        setErreur('Impossible de charger les offres. Vérifiez que le serveur est démarré.');
      } finally {
        setLoading(false);
      }
    }
    chargerStages();
  }, []);

  async function voirDetails(id) {
    setErreurAction('');
    try {
      const stage = await getStageById(id);
      if (stage) {
        setStageSelectionne(stage);
      } else {
        setErreurAction('Cette offre est introuvable.');
      }
    } catch {
      setErreurAction('Impossible de charger les détails.');
    }
  }

  function ouvrirAjout() {
    setStageAModifier(null);
    setAfficherFormulaire(true);
  }

  function ouvrirModification(stage) {
    setStageAModifier(stage);
    setAfficherFormulaire(true);
  }

  function fermerFormulaire() {
    setStageAModifier(null);
    setAfficherFormulaire(false);
  }

  async function enregistrerStage(donnees) {
    setErreurAction('');
    try {
      if (stageAModifier) {
        await updateStage(stageAModifier.id, donnees);
      } else {
        await createStage(donnees);
      }
      fermerFormulaire();
      setStageSelectionne(null);
      setStages(await getStages()); // actualiser la liste
    } catch (e) {
      setErreurAction(e.message);
    }
  }

  async function supprimerStage(id) {
    if (!window.confirm('Voulez-vous vraiment supprimer cette offre ?')) return;
    setErreurAction('');
    try {
      await deleteStage(id);
      setStageSelectionne(null);
      setStages(await getStages()); // actualiser la liste
    } catch (e) {
      setErreurAction(e.message);
    }
  }

  function reinitialiser() {
    setRecherche('');
    setVille('');
  }

  // Liste des villes sans doublons, construite à partir des offres
  const villes = [...new Set(stages.map((stage) => stage.ville))];

  const stagesFiltres = stages.filter((stage) => {
    const texte = recherche.toLowerCase();
    const correspondRecherche = stage.titre.toLowerCase().includes(texte);
    const correspondVille = ville === '' || stage.ville === ville;
    return correspondRecherche && correspondVille;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-slate-900">Offres de stage</h2>
          <button
            onClick={ouvrirAjout}
            className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
          >
            + Ajouter une offre
          </button>
        </div>

        {afficherFormulaire && (
          <StageForm
            key={stageAModifier ? stageAModifier.id : 'nouveau'}
            stageInitial={stageAModifier}
            onEnregistrer={enregistrerStage}
            onAnnuler={fermerFormulaire}
          />
        )}

        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher par titre"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2"
          />
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2"
          >
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <button
            onClick={reinitialiser}
            className="rounded-lg bg-slate-700 px-4 py-2 font-medium text-white hover:bg-slate-800"
          >
            Réinitialiser
          </button>
        </div>

        {erreurAction && <p className="mb-4 text-red-700">{erreurAction}</p>}

        {stageSelectionne && (
          <aside className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
            <p className="mt-2 text-sm text-slate-700">
              {stageSelectionne.entreprise} — {stageSelectionne.ville}
            </p>
            <p className="mt-1 text-sm">Domaine : {stageSelectionne.domaine}</p>
            <p className="mt-1 text-sm">Durée : {stageSelectionne.duree}</p>
            <p className="mt-3">{stageSelectionne.description}</p>
            <button
              onClick={() => setStageSelectionne(null)}
              className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white"
            >
              Fermer
            </button>
          </aside>
        )}

        {loading && <p>Chargement des offres...</p>}
        {erreur && <p className="text-red-700">{erreur}</p>}

        {!loading && !erreur && (
          <>
            <p className="mb-4 text-sm text-slate-600">
              {stagesFiltres.length} offre(s) trouvée(s)
            </p>
            {stagesFiltres.length === 0 && <p>Aucune offre ne correspond à votre recherche.</p>}
            <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stagesFiltres.map((stage) => (
                <StageCard
                  key={stage.id}
                  stage={stage}
                  onVoirDetails={voirDetails}
                  onModifier={ouvrirModification}
                  onSupprimer={supprimerStage}
                />
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
