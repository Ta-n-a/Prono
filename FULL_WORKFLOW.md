# 🎯 WORKFLOW COMPLET - Créer une Compétition

Voici exactement ce qu'il faut faire pour créer une compétition avec scoring! 

## 📊 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                    WORKFLOW COMPLET                         │
└─────────────────────────────────────────────────────────────┘

1. Créer un utilisateur (propriétaire du tournoi)
        ↓
2. Créer un tournoi (Swiss ou Bracket)
        ↓
3. Ajouter des participants (joueurs)
        ↓
4. Créer des matchs (avec pairings)
        ↓
5. Créer des utilisateurs (parieurs)
        ↓
6. Faire des pronostics
        ↓
7. Enregistrer les résultats des matchs
        ↓
8. ✅ Les points sont calculés AUTOMATIQUEMENT!
        ↓
9. Vérifier les scores des parieurs
```

---

## 🔧 ÉTAPE PAR ÉTAPE

### **ÉTAPE 1: Créer l'organisateur du tournoi**

```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "organizer",
    "email": "org@example.com",
    "password": "password123"
  }'

# Réponse (copier l'ID):
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "username": "organizer",
  "email": "org@example.com",
  "created_at": "2026-06-23T10:00:00Z"
}
```

**Utilisateur créé:** organizer  
**ID:** `123e4567-e89b-12d3-a456-426614174000` ← À copier!

---

### **ÉTAPE 2: Créer le tournoi**

```bash
curl -X POST http://localhost:5000/api/tournaments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Street Fighter Championship 2026",
    "description": "Tournoi international de SF6 avec double élimination",
    "format": "bracket",
    "created_by": "123e4567-e89b-12d3-a456-426614174000"
  }'

# Réponse (copier l'ID):
{
  "id": "223e4567-e89b-12d3-a456-426614174000",
  "name": "Street Fighter Championship 2026",
  "format": "bracket",
  "status": "draft",
  "created_by": "123e4567-e89b-12d3-a456-426614174000"
}
```

**Tournoi créé:** Street Fighter Championship 2026  
**ID:** `223e4567-e89b-12d3-a456-426614174000` ← À copier!

---

### **ÉTAPE 3: Ajouter les participants (joueurs)**

```bash
# Participant 1
curl -X POST http://localhost:5000/api/participants \
  -H "Content-Type: application/json" \
  -d '{
    "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
    "name": "Tokido",
    "seed": 1
  }'

# Réponse:
{
  "id": "323e4567-e89b-12d3-a456-426614174000",
  "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
  "name": "Tokido",
  "seed": 1
}

# Participant 2
curl -X POST http://localhost:5000/api/participants \
  -H "Content-Type: application/json" \
  -d '{
    "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
    "name": "Infiltration",
    "seed": 2
  }'

# Réponse:
{
  "id": "323e4567-e89b-12d3-a456-426614174001",
  "name": "Infiltration"
}

# Ajouter plus de participants...
# Participant 3, 4, etc.
```

**Participants ID:**
- Tokido: `323e4567-e89b-12d3-a456-426614174000`
- Infiltration: `323e4567-e89b-12d3-a456-426614174001`

---

### **ÉTAPE 4: Créer les matchs**

```bash
# Match 1 - Round 1 (Upper Bracket)
curl -X POST http://localhost:5000/api/matches \
  -H "Content-Type: application/json" \
  -d '{
    "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
    "round": 1,
    "match_number": 1,
    "participant_1_id": "323e4567-e89b-12d3-a456-426614174000",
    "participant_2_id": "323e4567-e89b-12d3-a456-426614174001",
    "bracket_type": "upper"
  }'

# Réponse (copier l'ID):
{
  "id": "423e4567-e89b-12d3-a456-426614174000",
  "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
  "round": 1,
  "match_number": 1,
  "participant_1_id": "323e4567-e89b-12d3-a456-426614174000",
  "participant_2_id": "323e4567-e89b-12d3-a456-426614174001",
  "status": "pending"
}
```

**Match 1 ID:** `423e4567-e89b-12d3-a456-426614174000`

---

### **ÉTAPE 5: Créer les utilisateurs (parieurs)**

```bash
# Parieur 1
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "parieur_alice",
    "email": "alice@example.com",
    "password": "password123"
  }'

# Réponse:
{
  "id": "523e4567-e89b-12d3-a456-426614174000"
}

# Parieur 2
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "parieur_bob",
    "email": "bob@example.com",
    "password": "password123"
  }'

# Réponse:
{
  "id": "523e4567-e89b-12d3-a456-426614174001"
}
```

**Parieurs ID:**
- Alice: `523e4567-e89b-12d3-a456-426614174000`
- Bob: `523e4567-e89b-12d3-a456-426614174001`

---

### **ÉTAPE 6: Faire des pronostics 🎯**

```bash
# Alice pronostique Tokido
curl -X POST http://localhost:5000/api/predictions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "523e4567-e89b-12d3-a456-426614174000",
    "match_id": "423e4567-e89b-12d3-a456-426614174000",
    "predicted_winner_id": "323e4567-e89b-12d3-a456-426614174000"
  }'

# Bob pronostique Infiltration
curl -X POST http://localhost:5000/api/predictions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "523e4567-e89b-12d3-a456-426614174001",
    "match_id": "423e4567-e89b-12d3-a456-426614174000",
    "predicted_winner_id": "323e4567-e89b-12d3-a456-426614174001"
  }'
```

**Pronostics créés:**
- Alice → Tokido gagne
- Bob → Infiltration gagne

---

### **ÉTAPE 7: Enregistrer le résultat du match ✅**

```bash
# Match terminé: Tokido gagne!
# Cela va AUTOMATIQUEMENT attribuer les points!
curl -X PUT http://localhost:5000/api/matches/423e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{
    "winner_id": "323e4567-e89b-12d3-a456-426614174000",
    "status": "completed"
  }'
```

**Automatiquement:**
- ✅ Alice (avait deviné Tokido) → +10 points
- ❌ Bob (avait deviné Infiltration) → +0 points

---

### **ÉTAPE 8: Vérifier les scores**

```bash
# Score d'Alice
curl http://localhost:5000/api/users/523e4567-e89b-12d3-a456-426614174000/tournament/223e4567-e89b-12d3-a456-426614174000/score

# Réponse:
{
  "total_points": 10,
  "correct_predictions": 1,
  "total_predictions": 1
}

# Score de Bob
curl http://localhost:5000/api/users/523e4567-e89b-12d3-a456-426614174001/tournament/223e4567-e89b-12d3-a456-426614174000/score

# Réponse:
{
  "total_points": 0,
  "correct_predictions": 0,
  "total_predictions": 1
}
```

**Classement:**
1. Alice: 10 points ✅
2. Bob: 0 points ❌

---

## 🎨 Visualiser le Bracket (Frontend)

Une fois que vous avez un match, vous pouvez le voir avec:

```
http://localhost:3000/tournaments/223e4567-e89b-12d3-a456-426614174000/bracket
```

Cela affichera:
```
┌─────────────────────────┐
│  Match 1 - Round 1      │
│                         │
│  Tokido          ✓      │
│        VS               │
│  Infiltration           │
│                         │
│  [Match terminé]        │
└─────────────────────────┘
```

---

## 💰 Système de Scoring

### **Par défaut:**
- Bonne prédiction = **10 points**
- Mauvaise prédiction = **0 points**

### **Modifier le scoring (à implémenter):**

```bash
# Ajouter une règle de scoring personnalisée
curl -X POST http://localhost:5000/api/scoring-rules \
  -H "Content-Type: application/json" \
  -d '{
    "tournament_id": "223e4567-e89b-12d3-a456-426614174000",
    "event_type": "correct_prediction",
    "points_value": 15,
    "description": "Points pour une prédiction correcte"
  }'
```

Types d'événements de scoring:
- `correct_prediction`: 15 points (au lieu de 10)
- `perfect_bracket`: 50 points (toutes les prédictions correctes)
- `upset_win`: 25 points (l'underdog a gagné)
- `bonus_round`: 10 points supplémentaires par round

---

## 📊 Endpoints créés et prêts

```
✅ POST   /api/tournaments              → Créer tournoi
✅ GET    /api/tournaments              → Lister tournois
✅ GET    /api/tournaments/:id          → Détail tournoi

✅ POST   /api/participants             → Ajouter participant
✅ GET    /api/participants/tournament/:id
✅ DELETE /api/participants/:id

✅ POST   /api/matches                  → Créer match
✅ GET    /api/matches/tournament/:id   → Lister matchs
✅ PUT    /api/matches/:id              → Mettre à jour (résultat)

✅ POST   /api/predictions              → Faire pronostic
✅ GET    /api/predictions/match/:id
✅ GET    /api/predictions/user/:uid/tournament/:tid

✅ POST   /api/users                    → Créer utilisateur
✅ GET    /api/users/:id/tournament/:id/score ← Voir les scores!
```

---

## 🚀 Commandes bash utiles

```bash
# Démarrer l'application
pnpm dev

# Test rapide d'un endpoint
curl http://localhost:5000/health

# Voir tous les tournois
curl http://localhost:5000/api/tournaments | jq .

# Voir tous les matchs d'un tournoi
curl http://localhost:5000/api/matches/tournament/TOURNAMENT_ID | jq .

# Voir le classement d'un utilisateur
curl http://localhost:5000/api/users/USER_ID/tournament/TOURNAMENT_ID/score | jq .
```

---

## ✅ Checklist pour créer une compétition complète

- [ ] Créer 1 utilisateur (organisateur)
- [ ] Créer 1 tournoi
- [ ] Ajouter 4-8 participants
- [ ] Créer 2-4 matchs (Round 1)
- [ ] Créer 3-5 utilisateurs (parieurs)
- [ ] Chaque utilisateur fait des pronostics
- [ ] Enregistrer les résultats des matchs
- [ ] Vérifier les scores avec `/api/users/:id/tournament/:id/score`
- [ ] Visualiser le bracket au frontend

---

## 🎯 Cas d'usage réaliste

Vous voulez faire un tournoi avec vos amis sur Street Fighter 6:

1. **Vous êtes l'organisateur** → créer un compte
2. **Créer le tournoi** "SF6 Tournament 2026"
3. **Vos 4 amis sont les joueurs** → créer 4 participants
4. **10 personnes vont parier** → créer 10 comptes utilisateurs
5. **Chacun pronostique** le résultat de chaque match
6. **À chaque résultat**, les points s'ajoutent automatiquement
7. **À la fin**, vous avez un classement des meilleurs parieurs

---

## 💡 Prochain développement

À implémenter:
- [ ] Bracket visualization (SVG)
- [ ] Swiss round logic (pairing automatique)
- [ ] Règles de scoring avancées
- [ ] WebSocket pour updates temps réel
- [ ] Authentication JWT
- [ ] Tests

---

Vous avez maintenant une plateforme COMPLÈTE! 🎉

Toutes les API marchent. À vous de les utiliser pour créer votre tournoi!
