📌 GLSEBI — Gestion Locale de Sebikotane

GLSEBI est une application municipale conçue pour la Commune de Sebikotane, destinée à centraliser et simplifier la gestion administrative, domaniale et financière. Développée avec des technologies modernes (Electron, Next.js, React, Prisma, SQLite/PostgreSQL), elle est installable sur Windows (.exe) et utilisable par l’ensemble du personnel municipal.

🎯 Objectifs

Numériser les procédures municipales (employés, foncier, finances, guichet, maintenance).

Sécuriser l’accès aux données via un système d’authentification robuste (login, rôles, 2FA).

Améliorer la transparence et la traçabilité grâce aux logs d’audit.

Accélérer la prise en charge des citoyens via un guichet numérique intégré.

Fournir des statistiques en temps réel pour soutenir les décisions stratégiques.

🔑 Fonctionnalités principales
1. Authentification & sécurité

Gestion des agents et rôles (admin, régisseur, RH, guichet, technique).

Connexion sécurisée avec bcrypt et 2FA (code email ou SMS).

Permissions par module (ex. seul le régisseur accède à la trésorerie).

Logs d’audit détaillés (qui a modifié, supprimé ou consulté une donnée).

2. Modules fonctionnels

Employés : gestion du personnel, photos, pointages, affectations.

Foncier : parcelles, affectations, titres, permis de construire.

Trésorerie : encaissements, quittances, taxes, état de caisse.

Guichet citoyen : rendez-vous, tickets d’attente, suivi des dossiers.

Maintenance : interventions techniques, suivi des équipements, rapports.

3. Documents & exports

Génération de PDF officiels (reçus, attestations, certificats).

Exports en Excel/CSV pour analyses externes.

Impression directe depuis l’application.

4. Tableaux de bord

Statistiques en temps réel sur recettes, fréquentation, interventions.

Graphiques dynamiques (Recharts, Chart.js).

Filtres temporels (jour, semaine, mois, année).

5. Sauvegarde & restauration

Sauvegardes automatiques de la base SQLite/Postgres.

Export compressé et chiffré (AES).

Restauration simple en cas de panne.

6. Notifications

Popups internes pour alertes (paiement en attente, dossier validé, RDV proche).

Notifications administratives pour les agents connectés.

7. Extensibilité réseau

Fonctionnement multi-poste (un poste maître + clients connectés).

Option PostgreSQL pour un usage collaboratif simultané.

8. Expérience utilisateur

Interface moderne avec React + Tailwind.

Mode sombre/clair personnalisable.

Recherche globale (CTRL+K).

Icônes simples et compréhensibles (Lucide-react).

9. Déploiement & mise à jour

Installation facile sous Windows (.exe) via electron-builder.

Auto-update configurable pour déploiement rapide dans la mairie.

Option d’installation silencieuse sur tout le parc informatique.

🏛️ Impact attendu

Gain de temps administratif grâce à l’automatisation.

Transparence renforcée dans la gestion municipale.

Amélioration du service citoyen (moins d’attente, plus de suivi).

Centralisation sécurisée des données de la commune.
