# 🎯 Checklist - Avant de développer

Liste complète pour être prêt à commencer le développement.

## ✅ Installation initiale

### Étape 1: Node.js et pnpm
```bash
# Vérifier Node.js >= 18
node --version

# Installer pnpm (si pas déjà fait)
npm install -g pnpm

# Vérifier pnpm
pnpm --version
```

### Étape 2: PostgreSQL

**Ubuntu:**
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo service postgresql start
```

**Mac (Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

**Windows:**
- Télécharger [PostgreSQL](https://www.postgresql.org/download/windows/)
- Installer et noter le mot de passe `postgres`

**Vérifier:**
```bash
psql --version
```

### Étape 3: Créer la base de données

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Dans psql:
CREATE DATABASE prono;
\q

# Ou directement:
createdb prono
```

### Étape 4: Cloner et installer le projet

```bash
cd /workspaces/Prono
pnpm install
```

## 🔧 Configuration

### Backend (.env)

Créer `packages/backend/.env`:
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

Créer `packages/frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Lancer l'application

### Option 1: Tout ensemble (recommandé)

```bash
cd /workspaces/Prono
pnpm dev
```

Cela va démarrer:
- ✅ Backend sur http://localhost:5000
- ✅ Frontend sur http://localhost:3000

### Option 2: Séparément (pour debug)

**Terminal 1 - Backend:**
```bash
cd /workspaces/Prono
pnpm --filter backend dev
```

**Terminal 2 - Frontend:**
```bash
cd /workspaces/Prono
pnpm --filter frontend dev
```

## ✨ Vérifications

### Test 1: Santé du backend
```bash
curl http://localhost:5000/health
# Devrait retourner: {"status":"ok"}
```

### Test 2: Créer un utilisateur

```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass123"}'
# Devrait retourner un objet utilisateur avec un ID
```

### Test 3: Lister les tournois

```bash
curl http://localhost:5000/api/tournaments
# Devrait retourner un tableau (vide au début)
```

### Test 4: Frontend accessible

Ouvrir http://localhost:3000 dans le navigateur
- Devrait voir la page d'accueil avec "Bienvenue sur Prono"

## 📊 État du projet

### ✅ Complété
- [x] Structure monorepo
- [x] Base de données schema
- [x] API Users (CRUD)
- [x] API Tournaments (CRUD)
- [x] API Predictions (CRUD)
- [x] Frontend React de base
- [x] Routing
- [x] Pages principales
- [x] Documentation

### ⏳ À faire (Priority)
- [ ] API Participants (CRUD)
- [ ] API Matches (CRUD)
- [ ] Frontend pour participants
- [ ] Frontend pour matches
- [ ] Frontend pour pronostics
- [ ] Bracket visualization
- [ ] Swiss algorithm

### 🔄 À faire (Phase 2)
- [ ] Authentication JWT
- [ ] Admin panel
- [ ] Scoring calculation
- [ ] Real-time updates
- [ ] Tests

## 🐛 Troubleshooting

### Port déjà utilisé
```bash
# Libérer le port 5000
lsof -ti:5000 | xargs kill -9

# Ou change le PORT dans .env
PORT=5001
```

### PostgreSQL ne démarre pas
```bash
# Status
sudo systemctl status postgresql

# Restart
sudo systemctl restart postgresql

# Ou sur Mac
brew services restart postgresql
```

### Erreur "ENOENT: no such file or directory"
```bash
# Réinstaller les dépendances
rm -rf node_modules
pnpm install
```

### Module not found
```bash
# Installer les dépendances manquantes
pnpm install
```

## 📚 Fichiers importants à connaître

```
packages/
├── backend/
│   ├── src/
│   │   ├── index.ts              ← Point d'entrée du serveur
│   │   ├── db/init.ts            ← Création des tables
│   │   ├── routes/
│   │   │   ├── tournaments.ts     ← Endpoints tournois
│   │   │   ├── predictions.ts     ← Endpoints pronostics
│   │   │   └── users.ts           ← Endpoints utilisateurs
│   │   └── db/client.ts           ← Connexion DB
│   └── .env                       ← Variables d'env
│
├── frontend/
│   ├── src/
│   │   ├── main.tsx               ← Point d'entrée React
│   │   ├── App.tsx                ← Routing
│   │   ├── pages/                 ← Pages principales
│   │   ├── components/            ← Composants réutilisables
│   │   └── api/client.ts          ← Client API
│   ├── vite.config.ts             ← Config Vite
│   └── .env                       ← Variables d'env
│
└── shared/
    └── types.ts                   ← Types partagés
```

## 🔐 Sécurité (À implémenter)

- [ ] JWT authentication
- [ ] Password hashing (bcrypt)
- [ ] Input validation (Joi)
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] SQL injection prevention (Prepared statements - déjà fait)

## 📈 Performance (À implémenter)

- [ ] Database indexing
- [ ] Caching strategy
- [ ] Connection pooling
- [ ] Query optimization

## 🧪 Tests (À implémenter)

```bash
# Ajouter plus tard
pnpm test
pnpm test:e2e
pnpm test:coverage
```

## 📖 Ressources

- [GETTING_STARTED.md](./GETTING_STARTED.md) - Guide complet
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Design du système
- [ROADMAP.md](./ROADMAP.md) - Plan de développement
- [API_TESTING.md](./API_TESTING.md) - Tester l'API
- [SNIPPETS.md](./SNIPPETS.md) - Code examples
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Pour contribuer

## ✅ Checklist avant de commencer à coder

- [ ] Node.js >= 18 installé
- [ ] pnpm installé
- [ ] PostgreSQL installé et démarré
- [ ] Base de données `prono` créée
- [ ] `.env` du backend configuré
- [ ] `.env` du frontend configuré
- [ ] `pnpm install` lancé
- [ ] Backend démarre: `pnpm --filter backend dev`
- [ ] Frontend démarre: `pnpm --filter frontend dev`
- [ ] http://localhost:5000/health répond
- [ ] http://localhost:3000 affiche la page

## 🎯 Prochaine action

**Une fois tout configuré:**

1. Lire [ROADMAP.md](./ROADMAP.md)
2. Commencer par Phase 1 - Priority 1
3. Implémenter les endpoints Participants
4. Puis les endpoints Matches
5. Ajouter les pages frontend correspondantes

---

**Tous les outils sont maintenant en place!** 🚀

Commencez par copier le contenu ci-dessus dans un terminal et suivez chaque étape.

Questions? Consultez les fichiers `.md` de documentation.

Bon codage! 💻
