# SmartStage – TP intégrateur (M117 Architecture Web pour IA)

**Étudiant :** EL KHADIR WALID – Bachelor 2IADS, EST Béni Mellal

Application de consultation et de gestion des offres de stage.

## Architecture

```
React (Vite + Tailwind)  --HTTP/JSON-->  NestJS Controller --> Service --> Prisma --> MySQL (XAMPP)
        localhost:5173                     localhost:3000                              base smartstage
```

![Schéma de l'architecture](docs/architecture.png)

## Prérequis

- Node.js 22 LTS
- pnpm 10 (`npm install -g pnpm@10`)
- XAMPP (Apache + MySQL/MariaDB) et phpMyAdmin
- Git

## 1. Base de données

1. Démarrer Apache et MySQL dans XAMPP, ouvrir http://localhost/phpmyadmin.
2. Créer une base **vide** nommée `smartstage` (aucune table créée à la main).

## 2. Backend (NestJS + Prisma)

```bash
cd backend
pnpm install
cp .env.example .env          # puis adapter DATABASE_URL
pnpm exec prisma migrate dev  # crée la table stages à partir de prisma/schema.prisma
pnpm exec prisma generate
pnpm run start:dev            # http://localhost:3000/stages
```

Données initiales : 5 offres insérées avec l'onglet « Insérer » de phpMyAdmin
(équivalent SQL : `database/donnees_initiales.sql`).

## 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

## Routes de l'API

| Méthode | Route | Rôle |
|---|---|---|
| GET | /stages | Liste des offres |
| GET | /stages/:id | Détails d'une offre |
| GET | /stages/ville/:ville | Filtrage par ville |
| POST | /stages | Ajout |
| PATCH | /stages/:id | Modification |
| DELETE | /stages/:id | Suppression |

## Captures d'écran

### Liste des offres
Recherche par titre, filtre par ville, réinitialisation et nombre de résultats.

![Liste des offres](docs/liste.png)

### Détails d'une offre
Affichés après un clic sur « Voir les détails » (requête `GET /stages/:id`).

![Détails d'une offre](docs/details.png)

### Formulaire de modification
Pré-rempli avec l'offre choisie (requête `PATCH /stages/:id`). Le même formulaire sert à l'ajout (`POST /stages`).

![Formulaire de modification](docs/formulaire.png)

### Version mobile
Les cartes passent sur une seule colonne sur petit écran.

<img src="docs/mobile.png" alt="Version mobile" width="300">
