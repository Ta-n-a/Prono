# CONTRIBUTING.md

## 🤝 Comment contribuer à Prono

Merci de l'intérêt pour ce projet! Voici comment contribuer.

## Process de contribution

### 1. Préparation
```bash
# Fork et clone le repo
git clone https://github.com/YOUR_USERNAME/Prono.git
cd Prono

# Créer une branche
git checkout -b feature/ma-feature
```

### 2. Développement
```bash
# Installer les dépendances
pnpm install

# Lancer le projet
pnpm dev
```

### 3. Commit
```bash
# Faire vos changements et committer
git add .
git commit -m "feat: description de la feature"
git push origin feature/ma-feature
```

### 4. Pull Request
- Ouvrir une PR vers `main`
- Décrire les changements
- Lier les issues si applicable
- Attendre la review

## Convention de code

### TypeScript
- Utiliser des types explicites
- Pas de `any` sauf si vraiment nécessaire
- Tester les types: `pnpm type-check`

### Commits
```
feat: nouvelle fonctionnalité
fix: correction de bug
refactor: restructuration
docs: documentation
style: formatage
test: tests
chore: maintenance
```

### Nommage
- Variables/fonctions: `camelCase`
- Classes/Types: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`

## Structurer une feature

### Exemple: Ajouter la gestion des participants

#### Backend
1. Créer le type dans `packages/shared/types.ts`:
```typescript
export interface Participant {
  id: string;
  tournament_id: string;
  name: string;
  seed?: number;
}
```

2. Créer la route dans `packages/backend/src/routes/participants.ts`:
```typescript
import { Router } from 'express';
export const participantsRouter = Router();
// Implémenter CRUD
```

3. Ajouter à `packages/backend/src/index.ts`:
```typescript
import { participantsRouter } from './routes/participants';
app.use('/api/participants', participantsRouter);
```

#### Frontend
1. Créer l'API client dans `packages/frontend/src/api/client.ts`:
```typescript
export const participantsAPI = {
  create: (data: any) => api.post('/participants', data),
  getByTournament: (tournamentId: string) => api.get(`/participants/tournament/${tournamentId}`),
  // ...
};
```

2. Créer le composant dans `packages/frontend/src/components/ParticipantsList.tsx`

3. Utiliser dans `packages/frontend/src/pages/`

### Tests avant PR
```bash
# Type checking
pnpm type-check

# Linting
pnpm lint

# Build
pnpm build
```

## Issues et discussions

Consulter les issues pour:
- 🐛 Bugs à corriger
- ✨ Features demandées
- 📝 Amélioration de la doc

## Questions?

Ouvrir une discussion ou une issue!

## Code of Conduct

Soyez respectueux et constructif dans les discussions.

Merci pour votre contribution! 🙌
