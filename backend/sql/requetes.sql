-- Données initiales (à exécuter après la migration)
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Développeur web React','Atlas Digital','Rabat','Développement web','2 mois','Création d''interfaces React.'),
('Assistant data analyst','DataNova','Casablanca','Data','3 mois','Nettoyage et visualisation de données.'),
('Développeur backend NestJS','CodeSouss','Agadir','Backend','2 mois','Conception d''une API REST.'),
('Stage en machine learning','AI Maroc','Rabat','Intelligence artificielle','4 mois','Entraînement de modèles.'),
('Technicien réseaux','NetPlus','Béni Mellal','Réseaux','6 semaines','Supervision réseau.');

-- Consultations demandées
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';
