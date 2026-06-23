# Prono - Platform de Pronostics Tournois ⚔️

Plateforme web pour créer et gérer facilement des pronostics sur des compétitions avec support des formats Swiss Round et Bracket Tournament (upper/lower bracket).

**Live Demo**: http://localhost:3000

## 🎯 Fonctionnalités

### ✅ Implémentées
- **Gestion des tournois** : Créez des tournois en format Swiss Round ou Bracket depuis l'interface web
- **Gestion des équipes** : Créez des équipes avec couleurs personnalisées et assignez des participants
- **Gestion des participants** : Ajoutez facilement les joueurs/participants au tournoi
- **Matchs** : Créez et gérez les matchs avec status (pending/ongoing/completed)
- **Système de pronostics** : Les utilisateurs peuvent prédire les résultats des matchs
- **Scoring automatique** : Les points sont attribués automatiquement quand un match se termine
- **Classements** : Suivi des scores des utilisateurs par tournoi
- **Résultats publics** : Partagez un lien pour voir les résultats du tournoi sans authentification
- **API REST complète** : 5 routes principales avec CRUD complets

### 🔄 En développement
- Génération automatique de matchs (Swiss round algorithm)
- Authentification utilisateurs
- Historique des matchs détaillé
- Statistiques avancées

## 🏗️ Architecture

Ce projet est un monorepo utilisant **pnpm** avec trois packages principaux:

```
prono/
├── packages/
│   ├── frontend/      # React + TypeScript + Vite
│   ├── backend/       # Node.js + Express + TypeScript
│   └── shared/        # Types et utilitaires partagés
├── docker-compose.yml # PostgreSQL service
└── package.json
```

### Stack technologique

- **Frontend** : React 18, TypeScript, Vite, Tailwind CSS, React Router
- **Backend** : Node.js, Express, TypeScript, Joi validation
- **Base de données** : PostgreSQL (8 tables)
- **Package manager** : pnpm

## 🚀 Démarrage Rapide

### Prérequis

- Node.js >= 18
- Docker (pour PostgreSQL) ou PostgreSQL >= 13 installé localement
- pnpm

### Installation

1. **Cloner et installer**
```bash
git clone <repo-url>
cd Prono
pnpm install
```

2. **Démarrer PostgreSQL**
```bash
# Avec Docker (recommandé)
docker-compose up -d

# Ou lancez PostgreSQL manuellement sur le port 5432
```

3. **Lancer l'application**
```bash
# Terminal 1: Frontend + Backend
pnpm dev

# L'app sera accessible sur:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000
```

## 📚 Documentation

- [START_HERE.md](./START_HERE.md) - Guide de démarrage
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Design du système
- [API_TESTING.md](./API_TESTING.md) - Exemples d'API avec curl
- [FULL_WORKFLOW.md](./FULL_WORKFLOW.md) - Workflow complet pas-à-pas
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Guide de contribution

## 🎮 Guide Utilisateur

### Créer un tournoi

1. Cliquez sur **"🚀 Créer un tournoi"** sur la page d'accueil
2. Remplissez les infos : nom, description, format (Bracket ou Swiss Round)
3. Cliquez "Créer le tournoi"
4. Vous êtes automatiquement redirigé vers la page d'administration

### Gérer un tournoi

#### Onglet "Participants"
- Ajoutez les joueurs/participants du tournoi
- Ils seront assignables aux équipes ou directement aux matchs

#### Onglet "Équipes"  
- Créez des équipes avec noms et couleurs personnalisées
- Assignez des participants aux équipes
- Gérez l'effectif de chaque équipe

#### Onglet "Matchs"
- Créez les matchs entre participants
- Marquez les gagnants pour mettre à jour les pronostics automatiquement
- Les points sont attribués en temps réel

#### Partagez les résultats
- Cliquez **"📋 Copier le lien de partage"** en haut
- Le lien public montre les matchs et résultats sans authentification
- La page se met à jour toutes les 10 secondes

## 🔌 API Endpoints

### Tournaments
- `POST /api/tournaments` - Créer un tournoi
- `GET /api/tournaments` - Lister les tournois
- `GET /api/tournaments/:id` - Détails d'un tournoi
- `PUT /api/tournaments/:id` - Mettre à jour un tournoi
- `DELETE /api/tournaments/:id` - Supprimer un tournoi

### Teams
- `POST /api/teams` - Créer une équipe
- `GET /api/teams/tournament/:tournament_id` - Lister les équipes
- `GET /api/teams/:id` - Détails d'une équipe avec membres
- `PUT /api/teams/:id` - Mettre à jour une équipe
- `DELETE /api/teams/:id` - Supprimer une équipe
- `POST /api/teams/:team_id/members` - Ajouter un participant à une équipe
- `DELETE /api/teams/:team_id/members/:participant_id` - Retirer d'une équipe

### Participants
- `POST /api/participants` - Ajouter un participant
- `GET /api/participants/tournament/:tournament_id` - Lister les participants
- `GET /api/participants/:id` - Détails d'un participant
- `PUT /api/participants/:id` - Mettre à jour un participant
- `DELETE /api/participants/:id` - Supprimer un participant

### Matches
- `POST /api/matches` - Créer un match
- `GET /api/matches/tournament/:tournament_id` - Lister les matchs
- `GET /api/matches/:id` - Détails d'un match
- `PUT /api/matches/:id` - Mettre à jour (marquer le gagnant)
- `DELETE /api/matches/:id` - Supprimer un match

### Predictions
- `POST /api/predictions` - Créer/mettre à jour une prédiction
- `GET /api/predictions/user/:user_id/tournament/:tournament_id` - Les prédictions d'un utilisateur
- `DELETE /api/predictions/:id` - Supprimer une prédiction

### Users
- `POST /api/users` - Créer un utilisateur
- `GET /api/users/:id` - Détails d'un utilisateur
- `GET /api/users/:id/tournament/:tournament_id/score` - Score d'un utilisateur pour un tournoi

## 💾 Schéma Base de Données

```sql
users (id, username, email, password, created_at)
tournaments (id, name, description, format, status, created_by, created_at)
teams (id, tournament_id, name, logo_url, color, created_at)
participants (id, tournament_id, user_id, name, seed, created_at)
team_members (id, team_id, participant_id) -- Relie participants aux équipes
matches (id, tournament_id, round, match_number, participant_1_id, participant_2_id, winner_id, status, created_at)
predictions (id, user_id, match_id, predicted_winner_id, points_awarded, is_correct, created_at)
scoring_rules (id, tournament_id, event_type, points, created_at)
```

## 🧪 Exemple d'utilisation complète

Voir [FULL_WORKFLOW.md](./FULL_WORKFLOW.md) pour un exemple détaillé avec toutes les commandes curl.

```bash
# 1. Créer un utilisateur
curl -X POST http://localhost:5000/api/users -H "Content-Type: application/json" \
  -d '{"username":"player1","email":"p1@ex.com","password":"pw123"}'

# 2. Créer un tournoi
curl -X POST http://localhost:5000/api/tournaments -H "Content-Type: application/json" \
  -d '{"name":"Tournament","description":"...","format":"bracket","created_by":"USER_ID"}'

# 3. Ajouter des participants
curl -X POST http://localhost:5000/api/participants -H "Content-Type: application/json" \
  -d '{"tournament_id":"TOURN_ID","name":"Ryu"}'

# ... et plus (voir FULL_WORKFLOW.md)
```

## 🛠️ Développement

### Structure du projet
```
packages/backend/
├── src/
│   ├── index.ts           # Server + routes
│   ├── db/
│   │   ├── init.ts        # Schéma de la base
│   │   └── client.ts      # Connection pool
│   └── routes/
│       ├── users.ts       # Users CRUD
│       ├── tournaments.ts # Tournaments CRUD
│       ├── teams.ts       # Teams CRUD + members
│       ├── participants.ts # Participants CRUD
│       ├── matches.ts     # Matches CRUD + auto-scoring
│       └── predictions.ts # Predictions CRUD

packages/frontend/
├── src/
│   ├── App.tsx
│   ├── pages/
│   │   ├── HomePage.tsx              # Accueil + création tournoi
│   │   ├── TournamentAdminPage.tsx   # Admin multi-tabs
│   │   ├── TournamentDetailPage.tsx  # Détails tournoi
│   │   ├── TournamentResultsPage.tsx # Vue publique résultats
│   │   └── BracketPage.tsx           # Matchs + pronostics
│   ├── components/
│   │   └── Navbar.tsx
│   └── api/
│       └── client.ts      # API client
```

### Tester les modifications
```bash
# Lancer les tests
pnpm run test

# Vérifier les types
pnpm run type-check

# Lint
pnpm run lint
```

## 📝 Notes

- Les mots de passe sont actuellement en base64 (⚠️ à remplacer par bcrypt)
- L'authentification est minimale (à implémenter)
- Les UUID sont générés côté serveur
- Les timestamps sont en UTC

## 🤝 Contributing

Consultez [CONTRIBUTING.md](./CONTRIBUTING.md) pour les directives de contribution.

## 📞 Support

Pour les problèmes ou suggestions, ouvrez une issue sur GitHub.

---

**Last Updated**: 2026-06-23  
**Status**: MVP Stable - Prêt pour les tests utilisateurs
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