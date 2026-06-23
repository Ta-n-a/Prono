# Prono - Platform de Pronostics Tournois

Plateforme web pour créer et gérer facilement des pronostics sur des compétitions avec support des formats Swiss Round et Bracket Tournament (upper/lower bracket).

## 🎯 Fonctionnalités

- **Gestion des tournois** : Créez des tournois en format Swiss Round ou Bracket
- **Système de pronostics** : Les utilisateurs peuvent prédire les résultats des matchs
- **Scoring flexible** : Ajustez les points gagnés pour chaque événement (match, joueur, résultat global)
- **Classements** : Suivi des scores des utilisateurs par tournoi
- **API REST** : API complète pour l'intégration

## 🏗️ Architecture

Ce projet est un monorepo utilisant **pnpm** avec trois packages principaux:

```
prono/
├── packages/
│   ├── frontend/      # React + TypeScript + Vite
│   ├── backend/       # Node.js + Express + TypeScript
│   └── shared/        # Types et utilitaires partagés
└── package.json
```

### Stack technologique

- **Frontend** : React 18, TypeScript, Vite, Tailwind CSS, React Router
- **Backend** : Node.js, Express, TypeScript
- **Base de données** : PostgreSQL
- **Package manager** : pnpm

## 🚀 Installation et Démarrage

### Prérequis

- Node.js >= 18
- PostgreSQL >= 13
- pnpm (ou npm/yarn)

### Configuration

1. **Cloner le repository**
```bash
git clone <repo-url>
cd Prono
```

2. **Installer les dépendances**
```bash
pnpm install
```

3. **Configuration de la base de données**

Créer une base de données PostgreSQL:
```sql
CREATE DATABASE prono;
```

4. **Variables d'environnement**

Backend (`packages/backend/.env`):
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prono
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development
```

Frontend (`packages/frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### Lancer l'application

**Développement** (frontend + backend en parallèle):
```bash
pnpm dev
```

**Backend seul**:
```bash
pnpm --filter backend dev
```

**Frontend seul**:
```bash
pnpm --filter frontend dev
```

Le frontend sera accessible sur `http://localhost:3000` et le backend sur `http://localhost:5000`.

## 📚 Endpoints API

### Tournois

- `GET /api/tournaments` - Lister tous les tournois
- `POST /api/tournaments` - Créer un tournoi
- `GET /api/tournaments/:id` - Récupérer un tournoi
- `PUT /api/tournaments/:id` - Mettre à jour un tournoi
- `DELETE /api/tournaments/:id` - Supprimer un tournoi

### Pronostics

- `POST /api/predictions` - Créer/mettre à jour un pronostic
- `GET /api/predictions/match/:match_id` - Récupérer les pronostics d'un match
- `GET /api/predictions/user/:user_id/tournament/:tournament_id` - Récupérer les pronostics d'un utilisateur
- `DELETE /api/predictions/:id` - Supprimer un pronostic

### Utilisateurs

- `POST /api/users` - Créer un utilisateur
- `GET /api/users/:id` - Récupérer un utilisateur
- `GET /api/users/:user_id/tournament/:tournament_id/score` - Récupérer le score d'un utilisateur

## 🗄️ Schéma de base de données

La base de données contient les tables suivantes:
- **users** - Utilisateurs
- **tournaments** - Tournois
- **participants** - Participants aux tournois
- **matches** - Matchs du tournoi
- **predictions** - Pronostics des utilisateurs
- **scoring_rules** - Règles de scoring par tournoi

## 📝 Prochaines étapes

- [ ] Authentification utilisateur (JWT)
- [ ] Page de détail du tournoi avec visualisation des brackets
- [ ] Système de scoring avancé
- [ ] Notifications temps réel (WebSocket)
- [ ] Tests unitaires et d'intégration
- [ ] Deployment (Docker, Vercel, Heroku)

## 🤝 Contribution

Le projet est en développement avec un ami. Consultez les issues ou pull requests pour voir les prochaines tâches.

## 📄 Licence

À définir