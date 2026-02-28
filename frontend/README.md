# Workout App - Projet Fullstack

Ce projet est une application web fullstack dédiée au Street Workout. Il propose une interface pour consulter des exercices, gérer des entraînements et lire des articles de blog, le tout répondant à une problématique concrète.

## Architecture du projet

Pour maintenir une architecture propre et séparer les responsabilités, j'ai organisé le code en deux dossiers distincts :
- `/backend` : API REST développée avec Symfony, gérant la logique métier et la sécurité.
- `/frontend` : Interface utilisateur moderne et réactive développée avec React.

## Prérequis
- PHP 8.2+
- Composer
- Node.js & npm
- PostgreSQL

---

## 1. Installation du Backend

Je me place dans le dossier backend et j'installe les dépendances requises :
```bash
cd backend
composer install
Je génère ensuite les clés privées et publiques nécessaires pour l'authentification JWT :

Bash
php bin/console lexik:jwt:generate-keypair
Je prépare la base de données, j'exécute les migrations et je charge le jeu de données initial (fixtures) :

Bash
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate
php bin/console doctrine:fixtures:load --append
2. Installation du Frontend
Dans un nouveau terminal, je me place dans le dossier frontend pour installer les paquets npm :

Bash
cd frontend
npm install
Variables d'environnement
Pour le backend, je configure le fichier .env (ou .env.local) avec les variables indispensables suivantes :

DATABASE_URL : La chaîne de connexion à la base PostgreSQL (ex: postgresql://ryan:123456@127.0.0.1:5432/myapp?serverVersion=16&charset=utf8).

APP_SECRET : La clé secrète de l'application Symfony (ex: APP_SECRET=a1b2c3d4e5f6g7h8i9j0...).

CORS_ALLOW_ORIGIN : L'adresse locale du frontend pour autoriser les requêtes (ex: ^http://localhost:5173$).

(Le frontend ne nécessite pas de fichier .env spécifique en développement, l'URL de l'API étant configurée pour pointer vers http://localhost:8000).

Commandes de lancement
Environnement de Développement
Backend :
J'utilise le serveur interne de PHP pour démarrer l'API et contourner les éventuelles restrictions de ports de l'OS :

Bash
cd backend
php -S 127.0.0.1:8000 -t public
Frontend :
Je démarre le serveur de développement Vite :

Bash
cd frontend
npm run dev
L'application est ensuite accessible depuis un navigateur sur http://localhost:5173.

Environnement de Production
Backend : Je configure un serveur web classique (Nginx ou Apache) pour qu'il pointe vers le dossier public/. Je passe la variable APP_ENV à prod dans le fichier .env et je nettoie le cache avec la commande php bin/console cache:clear.

Frontend : J'exécute la commande npm run build. Le dossier dist/ généré contient l'ensemble des fichiers statiques optimisés, prêts à être déployés sur n'importe quel service d'hébergement.