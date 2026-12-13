# SmartStage
Nom et prénom : Wissal Jniyane

## Prérequis
Node.js 22 LTS, pnpm 10, XAMPP (MySQL)

## Installation
1. Démarrer Apache et MySQL, créer la base vide `smartstage` dans phpMyAdmin.
2. Backend :
   ```
   cd backend
   cp .env.example .env      (Windows : copy .env.example .env)
   pnpm install
   pnpm prisma migrate dev --name init
   pnpm start:dev
   ```
3. Insérer les données (`backend/sql/requetes.sql` ou onglet Insérer).
4. Frontend (second terminal) :
   ```
   cd frontend
   pnpm install
   pnpm dev
   ```
Ouvrir http://localhost:5173

## Architecture
```mermaid
flowchart LR
  R[React] --> C[Controller NestJS] --> S[Service NestJS] --> P[Prisma] --> M[(MySQL)]
```

## API
GET /stages, GET /stages/:id, GET /stages/ville/:ville, POST /stages, PATCH /stages/:id, DELETE /stages/:id

## Captures
### Liste des offres
![Liste](docs/liste.png)

### Détails d'une offre
![Détails](docs/details.png)

### Formulaire
![Formulaire](docs/formulaire.png)

### Base de données
![phpMyAdmin](docs/phpmyadmin.png)
