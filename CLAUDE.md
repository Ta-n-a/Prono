# Prono CDL

Site de pronostics pour la Call of Duty League, en commencant par le Major 4 Paris (26-28 juin 2026).

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS v4 (via @tailwindcss/vite)
- Firebase Firestore (optionnel, fallback localStorage)
- React Router v6

## Commandes

```
npm install        # installer les deps
npm run dev        # dev server (localhost:5173)
npm run build      # build prod dans dist/
```

## Structure

- `src/data/teams.ts` — 12 equipes CDL + rosters
- `src/data/bracket.ts` — structure du bracket double elimination (18 matchs)
- `src/data/scoring.ts` — calcul des points
- `src/lib/firebase.ts` — couche de persistence (Firebase ou localStorage)
- `src/lib/types.ts` — types TypeScript
- `src/hooks/` — useUser, usePredictions, useResults
- `src/components/` — bracket, match, predictions, leaderboard, admin, ui

## Firebase (optionnel)

Sans Firebase, tout fonctionne en localStorage (un seul navigateur).
Pour le multi-joueur, creer un projet Firebase, activer Firestore, copier la config dans `.env`.

## Admin

Les pseudos "hadrien" et "admin" ont acces au panneau admin pour saisir les resultats.

## Scoring

- Bon vainqueur du match: 10 x cote Polymarket
- Score exact de la serie: bonus +50%
- Bonne prediction map: 5 pts
- Vainqueur du tournoi: 150 pts
- MVP / stats leaders: 50 pts chacun
