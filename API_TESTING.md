# 🧪 API Testing Guide

Guide pour tester l'API avec curl ou Postman.

## Health Check

```bash
curl http://localhost:5000/health
```

Response:
```json
{
  "status": "ok"
}
```

## Users API

### Créer un utilisateur

```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "player1",
    "email": "player1@example.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "player1",
  "email": "player1@example.com",
  "created_at": "2026-06-23T10:00:00Z",
  "updated_at": "2026-06-23T10:00:00Z"
}
```

**Copier l'ID utilisateur (vous en aurez besoin!)**

### Récupérer un utilisateur

```bash
curl http://localhost:5000/api/users/550e8400-e29b-41d4-a716-446655440000
```

### Récupérer le score d'un utilisateur

```bash
curl http://localhost:5000/api/users/550e8400-e29b-41d4-a716-446655440000/tournament/TOURNAMENT_ID/score
```

---

## Tournaments API

### Créer un tournoi

```bash
curl -X POST http://localhost:5000/api/tournaments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Open Evo 2024",
    "description": "Tournoi de fighting games",
    "format": "bracket",
    "created_by": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

Format: `"swiss"` ou `"bracket"`

Response:
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440111",
  "name": "Open Evo 2024",
  "description": "Tournoi de fighting games",
  "format": "bracket",
  "status": "draft",
  "created_by": "550e8400-e29b-41d4-a716-446655440000",
  "created_at": "2026-06-23T10:05:00Z",
  "updated_at": "2026-06-23T10:05:00Z"
}
```

**Copier l'ID du tournoi**

### Lister les tournois

```bash
curl http://localhost:5000/api/tournaments
```

### Récupérer un tournoi

```bash
curl http://localhost:5000/api/tournaments/660e8400-e29b-41d4-a716-446655440111
```

### Mettre à jour un tournoi

```bash
curl -X PUT http://localhost:5000/api/tournaments/660e8400-e29b-41d4-a716-446655440111 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "ongoing"
  }'
```

### Supprimer un tournoi

```bash
curl -X DELETE http://localhost:5000/api/tournaments/660e8400-e29b-41d4-a716-446655440111
```

---

## Predictions API

### Créer/Mettre à jour un pronostic

```bash
curl -X POST http://localhost:5000/api/predictions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "550e8400-e29b-41d4-a716-446655440000",
    "match_id": "770e8400-e29b-41d4-a716-446655440222",
    "predicted_winner_id": "880e8400-e29b-41d4-a716-446655440333"
  }'
```

### Récupérer les pronostics d'un match

```bash
curl http://localhost:5000/api/predictions/match/770e8400-e29b-41d4-a716-446655440222
```

### Récupérer les pronostics d'un utilisateur pour un tournoi

```bash
curl "http://localhost:5000/api/predictions/user/550e8400-e29b-41d4-a716-446655440000/tournament/660e8400-e29b-41d4-a716-446655440111"
```

### Supprimer un pronostic

```bash
curl -X DELETE http://localhost:5000/api/predictions/PREDICTION_ID
```

---

## Workflow complet

### 1. Créer 2 utilisateurs

```bash
# User 1
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "player1",
    "email": "p1@example.com",
    "password": "pass123"
  }'
# Copier l'ID du user

# User 2
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "player2",
    "email": "p2@example.com",
    "password": "pass123"
  }'
# Copier l'ID du user
```

### 2. Créer un tournoi

```bash
curl -X POST http://localhost:5000/api/tournaments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tekken Tournament",
    "format": "bracket",
    "created_by": "USER_ID_1"
  }'
# Copier l'ID du tournoi
```

### 3. Ajouter des participants (bientôt disponible)

```bash
# À implémenter: POST /api/participants
```

### 4. Créer des matchs (bientôt disponible)

```bash
# À implémenter: POST /api/matches
```

### 5. Faire des pronostics

```bash
# Une fois que les matches existent
curl -X POST http://localhost:5000/api/predictions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "USER_ID_1",
    "match_id": "MATCH_ID",
    "predicted_winner_id": "PARTICIPANT_ID_1"
  }'
```

### 6. Vérifier le score

```bash
curl "http://localhost:5000/api/users/USER_ID_1/tournament/TOURNAMENT_ID/score"
```

---

## Variables d'environnement à utiliser

Créer un fichier `.env` dans `packages/backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prono
DB_USER=postgres
DB_PASSWORD=postgres
NODE_ENV=development
```

---

## Utiliser Postman (Optional)

1. Télécharger [Postman](https://www.postman.com/downloads/)
2. Importer les endpoints
3. Tester chaque endpoint

### Collection Postman

Créer une collection avec ces endpoints:

```
POST   /api/users                     → Create user
GET    /api/users/:id                → Get user
POST   /api/tournaments               → Create tournament
GET    /api/tournaments               → List tournaments
GET    /api/tournaments/:id           → Get tournament
PUT    /api/tournaments/:id           → Update tournament
DELETE /api/tournaments/:id           → Delete tournament
POST   /api/predictions               → Create prediction
GET    /api/predictions/match/:id     → Get predictions for match
GET    /api/users/:uid/tournament/:tid/score → Get user score
```

---

## Erreurs communes

### 400 - Bad Request
Vérifier le JSON, les champs obligatoires

### 404 - Not Found
L'ID n'existe pas, vérifier l'UUID

### 409 - Conflict
Dupliquer (ex: username déjà pris)

### 500 - Server Error
Vérifier les logs du terminal backend

---

## Astuces

### Formatage JSON
```bash
curl http://localhost:5000/api/tournaments | jq .
# Ou avec python
curl http://localhost:5000/api/tournaments | python -m json.tool
```

### Enregistrer la réponse
```bash
curl http://localhost:5000/api/tournaments > tournaments.json
```

### Variables dans curl
```bash
USER_ID="550e8400-e29b-41d4-a716-446655440000"
curl http://localhost:5000/api/users/$USER_ID
```

---

## Prochains tests après implémentation

Une fois que **Participants** et **Matches** seront implémentés:

```bash
# Participants
POST   /api/participants
GET    /api/participants/tournament/:id
DELETE /api/participants/:id

# Matches
POST   /api/matches
GET    /api/matches/tournament/:id
PUT    /api/matches/:id
POST   /api/matches/:id/result
```

---

Happy testing! 🧪
