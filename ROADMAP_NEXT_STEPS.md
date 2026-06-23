# Roadmap - Prochaines Étapes 🚀

Ce document décrit les tâches prioritaires pour continuer le développement de Prono.

## Phase 1: Prédictions & Interface (Prochainement)

### 1.1 Interface de Prédiction sur le Bracket 
**Description**: Permettre aux utilisateurs de faire des pronostics directement sur la page BracketPage.tsx

**Tâches**:
- [ ] Ajouter des boutons "Prédire" sur chaque match
- [ ] Implémenter la logique de sélection du gagnant prédit
- [ ] Afficher les prédictions existantes
- [ ] Validation: empêcher les prédictions après le match
- [ ] Feedback utilisateur (succès/erreur)

**Fichiers à modifier**:
- `packages/frontend/src/pages/BracketPage.tsx`
- `packages/frontend/src/api/client.ts` (si besoin d'améliorations)

**Temps estimé**: 2-3 heures

---

### 1.2 Génération Automatique de Matchs
**Description**: Implémenter les algorithmes pour générer les matchs selon le format

**Tâches**:
- [ ] Algorithme Double Élimination (Bracket)
  - Créer le bracket initial (round 1)
  - Gérer les vainqueurs (upper bracket)
  - Gérer les perdants (lower bracket)
  - Finale(s)
- [ ] Algorithme Swiss Round
  - Génération round 1 (random ou par seed)
  - Appairage par score pour les rounds suivants
- [ ] Endpoint: `POST /api/tournaments/:id/generate-matches`
- [ ] Validation: empêcher la régénération

**Fichiers à créer/modifier**:
- `packages/backend/src/utils/bracket-generator.ts` (nouveau)
- `packages/backend/src/utils/swiss-generator.ts` (nouveau)
- `packages/backend/src/routes/tournaments.ts` (ajouter la route)

**Temps estimé**: 4-6 heures

---

### 1.3 Affichage du Classement en Temps Réel
**Description**: Afficher le leaderboard des meilleurs parieurs pour un tournoi

**Tâches**:
- [ ] Endpoint: `GET /api/tournaments/:id/leaderboard`
- [ ] Requête SQL pour récupérer:
  - User + points totaux
  - Nombre de prédictions correctes
  - Pourcentage de réussite
- [ ] Tri par points décroissants
- [ ] Implémentation sur TournamentResultsPage

**Fichiers à modifier**:
- `packages/backend/src/routes/tournaments.ts` (ajouter endpoint)
- `packages/frontend/src/pages/TournamentResultsPage.tsx` (lier le ranking)

**Temps estimé**: 1-2 heures

---

## Phase 2: Authentification & Utilisateurs (Semaine 2)

### 2.1 Authentification JWT
**Description**: Implémenter une véritable authentification avec tokens JWT

**Tâches**:
- [ ] Hasher les mots de passe (bcrypt au lieu de base64)
- [ ] Endpoint `POST /api/auth/login`
- [ ] Générer JWT sur succès
- [ ] Endpoint `POST /api/auth/register`
- [ ] Middleware de vérification JWT
- [ ] Appliquer JWT à toutes les routes protégées
- [ ] Stocker token en localStorage côté frontend

**Fichiers à créer/modifier**:
- `packages/backend/src/routes/auth.ts` (nouveau)
- `packages/backend/src/middleware/auth.ts` (nouveau)
- `packages/backend/src/index.ts` (appliquer middleware)
- `packages/frontend/src/api/client.ts` (ajouter Authorization header)
- `packages/frontend/src/pages/LoginPage.tsx` (nouveau)

**Dépendances à ajouter**:
- `jsonwebtoken`
- `bcryptjs`

**Temps estimé**: 3-4 heures

---

### 2.2 Profil Utilisateur
**Description**: Page pour voir/éditer le profil utilisateur

**Tâches**:
- [ ] Page: `GET /api/users/:id` (déjà existe, améliorer)
- [ ] Endpoint: `PUT /api/users/:id` (mise à jour)
- [ ] Frontend: `src/pages/UserProfilePage.tsx`
- [ ] Afficher: username, email, tournois créés, score global
- [ ] Édition: email, mot de passe

**Temps estimé**: 1-2 heures

---

## Phase 3: Finitions & Polish (Semaine 3)

### 3.1 Validation & Erreurs Améliorées
**Description**: Ajouter une meilleure validation et gestion d'erreurs

**Tâches**:
- [ ] Valider les entrées (Joi schemas complètes)
- [ ] Messages d'erreur clairs et utilisateur
- [ ] Error boundaries en React
- [ ] Notifications toast (succès/erreur)
- [ ] Logging côté serveur

**Packages recommandés**:
- `react-toastify` (notifications)
- Winston ou Pino (logging)

**Temps estimé**: 2-3 heures

---

### 3.2 Performance & Optimisations
**Description**: Optimiser l'application

**Tâches**:
- [ ] Ajouter des indexes de base de données
- [ ] Pagination sur les listes longues
- [ ] Caching des requêtes fréquentes
- [ ] Lazy loading des images
- [ ] Code splitting React

**Temps estimé**: 2-3 heures

---

### 3.3 Tests Unitaires & Intégration
**Description**: Ajouter des tests pour la stabilité

**Tâches**:
- [ ] Tests backend: `jest` + `supertest`
  - Tests API endpoints
  - Tests logique scoring
- [ ] Tests frontend: `vitest` + `React Testing Library`
  - Tests components
  - Tests pages
- [ ] CI/CD: GitHub Actions

**Temps estimé**: 4-5 heures

---

## Phase 4: Fonctionnalités Avancées (Semaine 4+)

### 4.1 Commentaires & Discussion
- [ ] Endpoint pour ajouter des commentaires sur les matchs
- [ ] Chat en temps réel (WebSocket)
- [ ] Notifications

### 4.2 Fichier Historique
- [ ] Garder trace de toutes les modifications
- [ ] Voir l'historique des matchs
- [ ] Export PDF des résultats

### 4.3 Personnalisation
- [ ] Thèmes (light/dark)
- [ ] Règles de scoring customisables par tournament
- [ ] Logos personnalisés pour les équipes

### 4.4 Stats Avancées
- [ ] Dashboard analytique
- [ ] Graphes de progression
- [ ] Statistiques par joueur

### 4.5 Intégrations
- [ ] Intégration Twitch pour les live streams
- [ ] Webhooks pour les notifications
- [ ] API publique pour intégrations tierces

---

## Tâches Immédiatement Prioritaires

### Cette Semaine 📌

1. **Faire fonctionner les prédictions sur l'UI**
   - Cliquable sur le bracket page
   - Afficher les prédictions en temps réel
   - Désactiver après le match
   
2. **Générer automatiquement les matchs**
   - Au moins l'algorithme Bracket simple
   - Bouton "Générer" sur la page d'admin
   
3. **Afficher le leaderboard**
   - Sur la page TournamentResultsPage
   - Auto-update toutes les 10s

---

## Configuration de Développement Recommandée

### IDE Extensions (VS Code)
```json
{
  "extensions": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "mhutchie.git-graph",
    "tamasfe.even-better-toml"
  ]
}
```

### Pre-commit Hooks
```bash
# À ajouter: husky + lint-staged pour checker avant chaque commit
pnpm add -D husky lint-staged
```

### Environment Variables
Créer des fichiers `.env.example` pour documenter les variables requises

---

## Notes de Maintenance

### Dettes Techniques à Adresser
1. Remplacer base64 par bcrypt pour les mots de passe
2. Améliorer la gestion des UUID (uuid v7 pour meilleure lisibilité temporelle)
3. Ajouter des indexes PostgreSQL sur les colonnes fréquemment queryées
4. Refactorer les routes pour en extraire la logique métier

### Sécurité
- [ ] Rate limiting sur les endpoints
- [ ] CORS configuration stricte
- [ ] Validation CSRF
- [ ] SQL injection prevention (déjà avec Joi + pg parameterized)
- [ ] XSS prevention (React par défaut, vérifier)

### Scalabilité Future
- Envisager Redis pour cache/sessions
- Bases de données en lecture pour les requêtes lourdes
- GraphQL pour réduire over-fetching
- Événements asynchrones (message queue) pour traitements longs

---

## Dépendances à Maintenir

### Backend
- `typescript` → garder à jour
- `express` → suivre les LTS
- `pg` → PostgreSQL driver
- `joi` → validation

### Frontend  
- `react` → suivre v18+ (v19+ disponible)
- `react-router-dom` → v6+
- `tailwindcss` → latest
- `vite` → latest

### Devops
- `docker-compose` → pour PostgreSQL en dev
- GitHub Actions → CI/CD

---

## Conseils pour Contributeurs

1. Créer une branche par feature : `git checkout -b feat/ma-feature`
2. Faire des commits atomiques avec messages clairs
3. Tester localement avant de pusher
4. Créer une PR avec description détaillée
5. Attendre la review avant de merger

---

**Last Updated**: 2026-06-23  
**Status**: En cours de développement - MVP v1 complété
