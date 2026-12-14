-- Données initiales de la table stages (créée par Prisma Migrate).
-- Équivalent SQL des 5 lignes saisies avec l'onglet « Insérer » de phpMyAdmin.
USE smartstage;

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Stage React', 'WebTech', 'Casablanca', 'Développement Web', '3 mois', 'Créer des interfaces React.'),
('Stage Data Science', 'DataLab', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyser des données.'),
('Stage Backend', 'SoftSolutions', 'Béni Mellal', 'Développement Web', '2 mois', 'Concevoir des API REST.'),
('Stage Machine Learning', 'AI Factory', 'Casablanca', 'Intelligence Artificielle', '6 mois', 'Tester des modèles ML.'),
('Stage Business Intelligence', 'InfoData', 'Rabat', 'Data Analyse', '3 mois', 'Créer des tableaux de bord.');
