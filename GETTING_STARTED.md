# Guide de Démarrage Prono

## 🎮 Démarrage Rapide

### 1. Installation des dépendances
```bash
cd /workspaces/Prono
pnpm install
```

### 2. Configuration PostgreSQL
```bash
# Si PostgreSQL n'est pas installé
# Sur Ubuntu: sudo apt-get install postgresql postgresql-contrib
# Sur Mac: brew install postgresql

# Démarrer PostgreSQL
sudo service postgresql start  # ou brew services start postgresql

# Créer la base de données
psql -U postgres -c "CREATE DATABASE prono;"
```

### 3. Démarrer l'application
```bash
# Terminal 1 - Backend
pnpm --filter backend dev

# Terminal 2 - Frontend
pnpm --filter frontend dev
```

Accédez à: 
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Health: http://localhost:5000/health

## 📦 Structure du projet

```
packages/
├── backend/
│   ├── src/
│   │   ├── index.ts           # Point d'entrée
│   │   ├── db/
│   │   │   ├── client.ts      # Connexion PostgreSQL
│   │   │   └── init.ts        # Initialisation DB
│   │   └── routes/
│   │       ├── tournaments.ts # API Tournois
│   │       ├── predictions.ts # API Pronostics
│   │       └── users.ts       # API Utilisateurs
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── main.tsx           # Point d'entrée React
│   │   ├── App.tsx            # Routage principal
│   │   ├── api/
│   │   │   └── client.ts      # Client API
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   └── pages/
│   │       ├── HomePage.tsx
│   │       ├── TournamentPage.tsx
│   │       └── TournamentDetailPage.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── shared/
    └── types.ts               # Types TypeScript partagés
```

## 🔧 Commandes principales

```bash
# Dev (tout)
pnpm dev

# Build
pnpm build

# Lint
pnpm lint

# Type check
pnpm type-check

# Package spécifique
pnpm --filter backend dev
pnpm --filter frontend dev
pnpm --filter shared dev
```

## 🗄️ Modèle de données

### Users
```typescript
id: UUID
username: string
email: string
password_hash: string
created_at: timestamp
```

### Tournaments
```typescript
id: UUID
name: string
format: 'swiss' | 'bracket'
status: 'draft' | 'ongoing' | 'completed'
created_by: UUID (user)
```

### Participants
```typescript
id: UUID
tournament_id: UUID
name: string
seed?: number
```

### Matches
```typescript
id: UUID
tournament_id: UUID
round: number
match_number: number
participant_1_id?: UUID
participant_2_id?: UUID
winner_id?: UUID
bracket_type?: 'upper' | 'lower'
status: 'pending' | 'ongoing' | 'completed'
```

### Predictions
```typescript
id: UUID
user_id: UUID
match_id: UUID
predicted_winner_id?: UUID
points_awarded: number
is_correct?: boolean
```

## 🎯 Fonctionnalités clés à développer

### Phase 1 (MVP)
- [x] Structure de base du projet
- [x] API Tournois (CRUD)
- [x] API Pronostics (CRUD)
- [x] API Utilisateurs (CRUD)
- [x] Interface de création de tournoi
- [ ] Page de détail tournoi avec affichage des matchs
- [ ] Système de pronostics sur page tournoi

### Phase 2
- [ ] Authentification JWT
- [ ] Visualisation des brackets
- [ ] Visualisation Swiss Round
- [ ] Système de scoring avancé
- [ ] Calcul automatique des points

### Phase 3
- [ ] WebSocket pour updates temps réel
- [ ] Dashboard utilisateur
- [ ] Classements et statistiques
- [ ] Notifications

## 🚨 Dépannage

### PostgreSQL ne démarre pas
```bash
# Vérifier le status
sudo service postgresql status

# Ou sur Mac
brew services list | grep postgres
```

### Port déjà utilisé
```bash
# Changer le port dans .env
PORT=5001

# Ou libérer le port
lsof -ti:5000 | xargs kill -9
```

### Erreur de connexion DB
Vérifier `.env` contient:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prono
DB_USER=postgres
DB_PASSWORD=postgres
```

## 💾 Variables d'environnement

### Backend (.env)
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prono
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🔗 Ressources utiles

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 📞 Support

N'hésitez pas à consulter le README.md principal pour plus d'infos!
