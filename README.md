# CDL Pronos — Major 4 Paris 2026

Site de pronostics entre potes pour le Major 4 de la Call of Duty League a Paris (26-28 juin 2026).

## Fonctionnalites

- **Bracket interactif** double elimination avec les 12 equipes CDL
- **Pronos par match** : vainqueur, score de la serie (BO5/BO7), vainqueur de chaque map
- **Pronos tournoi** : vainqueur final, MVP, plus de kills, meilleur KDA, plus de degats
- **Systeme de points** base sur les cotes Polymarket
- **Leaderboard** en temps reel entre joueurs
- **Mode admin** pour saisir les resultats

## Lancer le site

```bash
npm install
npm run dev
```

Le site demarre sur http://localhost:5173

## Multi-joueur (Firebase)

Par defaut le site fonctionne en localStorage (1 joueur par navigateur). Pour jouer entre potes avec un leaderboard partage :

1. Creer un projet sur [Firebase Console](https://console.firebase.google.com)
2. Activer **Cloud Firestore** (mode test)
3. Copier `.env.example` vers `.env` et remplir avec les cles du projet
4. Relancer `npm run dev`

## Equipes du Major 4

| Seed | Equipe | Joueurs |
|------|--------|---------|
| 1 | LA Thieves | aBeZy, HyDra, Nium, Scrap |
| 2 | Riyadh Falcons | Cellium, Exnid, KiSMET, Pred |
| 3 | OpTic Texas | Dashy, Huke, Mercules, Shotzzy |
| 4 | Paris Gentle Mates | Estreal, Ghosty, JoeDeceives, Sib |
| 5 | FaZe Vegas | 04, Abuzah, Drazah, Simp |
| 6 | Boston Breach | Afro, Purj, Spart, TJHaLy |
| 7 | G2 Minnesota | Envoy, Kremp, Nastie, Skyz |
| 8 | Carolina Royal Ravens | Exceed, Fire, KnoX, Lurqxx |
| 9 | Miami Heretics | MettalZ, ReeaL, RenKoR, SupeR |
| 10 | Toronto KOI | Abe, CleanX, Insight, Kips |
| 11 | Vancouver Surge | Craze, Lunarz, Mamba, Nero |
| 12 | Cloud9 New York | Encourage, Hide, Nejra, Wevy |

## Scoring

| Prono | Points |
|-------|--------|
| Bon vainqueur du match | 10 x cote Polymarket |
| Score exact de la serie | Bonus +50% |
| Bonne prediction map | 5 pts |
| Vainqueur du tournoi | 150 pts |
| MVP | 50 pts |
| Plus de kills | 50 pts |
| Meilleur KDA | 50 pts |
| Plus de degats | 50 pts |

## Next Steps

### Court terme (avant le Major)
- [ ] **Configurer Firebase** pour le multi-joueur (Firestore + env vars)
- [ ] **Deployer le site** (Vercel / Netlify / Firebase Hosting) pour que tout le monde y accede
- [ ] **Ajouter les cotes Polymarket** des rounds suivants au fur et a mesure qu'ils apparaissent
- [ ] **Verrouiller les pronos** automatiquement quand un match commence (basé sur `scheduledTime`)

### Moyen terme
- [ ] **Auto-fetch des resultats** depuis une API (Liquipedia / CDL API) au lieu de la saisie manuelle
- [ ] **Notifications** quand un match est termine et que les points sont mis a jour
- [ ] **Historique des pronos** — voir les pronos de chaque joueur en detail
- [ ] **Pronos live** — pouvoir modifier ses pronos map par map pendant un match (avec moins de points)

### Long terme (vision multi-compet)
- [ ] **Generaliser les formats** : supporter poules, round suisse, single elim, double elim
- [ ] **Creer une competition** depuis l'UI — entrer les equipes, le format, les horaires
- [ ] **Multi-sport / esport** — supporter n'importe quelle competition (LoL, Valorant, foot, etc.)
- [ ] **Systeme d'invitations** — creer un lobby prive avec un code, inviter ses potes
- [ ] **Integrer le backend existant** (`packages/backend/`) pour remplacer Firebase par une vraie API
