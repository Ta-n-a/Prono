# Architecture Prono

## Diagramme d'architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT BROWSER                         │
│              http://localhost:3000                          │
└──────────────────────────────┬──────────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │                     │
                    │   FRONTEND (React)  │
                    │  - Pages            │
                    │  - Components       │
                    │  - API Client       │
                    └──────────┬──────────┘
                               │ HTTP/REST
                    ┌──────────▼──────────────┐
                    │                        │
                    │  BACKEND (Express)     │
                    │  http://localhost:5000 │
                    │                        │
                    │  Routes:               │
                    │  - /api/tournaments    │
                    │  - /api/predictions    │
                    │  - /api/users          │
                    │  - /api/matches        │
                    │                        │
                    └──────────┬─────────────┘
                               │ SQL
                    ┌──────────▼──────────────┐
                    │   PostgreSQL (Port 5432)│
                    │                        │
                    │  Tables:               │
                    │  - users               │
                    │  - tournaments         │
                    │  - participants        │
                    │  - matches             │
                    │  - predictions         │
                    │  - scoring_rules       │
                    │                        │
                    └────────────────────────┘
```

## Flow d'une prédiction

```
User (Frontend)
    │
    ├─ Voir un tournoi
    │  └─> GET /api/tournaments/:id
    │      GET /api/tournaments/:id/matches
    │
    ├─ Créer un pronostic
    │  └─> POST /api/predictions
    │      {user_id, match_id, predicted_winner_id}
    │
    └─ Voir ses pronostics
       └─> GET /api/predictions/user/:user_id/tournament/:tournament_id
           GET /api/users/:user_id/tournament/:tournament_id/score
```

## Structure de données relational

```
┌──────────────┐
│    Users     │
├──────────────┤
│ id (PK)      │
│ username     │
│ email        │
│ password_hash│
└──────────────┘
       │
       │ 1:N
       └────────────────┐
                        │
       ┌────────────────┼─────────────────┐
       │                │                  │
       ▼                ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌───────────────┐
│ Tournaments  │  │ Predictions  │  │ ScoringRules  │
├──────────────┤  ├──────────────┤  ├───────────────┤
│ id (PK)      │  │ id (PK)      │  │ id (PK)       │
│ name         │  │ user_id (FK) │  │ tournament_id │
│ format       │  │ match_id (FK)│  │ event_type    │
│ status       │  │ predicted_*  │  │ points_value  │
│ created_by   │  │ points_*     │  └───────────────┘
└──────────────┘  └──────────────┘
       │                  ▲
       │ 1:N              │ N:1
       │                  │
       └──────────────────┤
                          │
       ┌──────────────────┤
       │                  │
       ▼                  │
┌──────────────┐          │
│ Participants │          │
├──────────────┤          │
│ id (PK)      │          │
│ tournament_id│          │
│ name         │          │
│ seed         │          │
└──────────────┘          │
       │                  │
       │ 1:N              │
       └──────────────────┤
                          │
            ┌─────────────┴─────────────┐
            │                           │
            ▼                           ▼
       ┌──────────────┐
       │   Matches    │
       ├──────────────┤
       │ id (PK)      │
       │ tournament_id│
       │ round        │
       │ participant_1│
       │ participant_2│
       │ winner       │
       │ bracket_type │
       │ status       │
       └──────────────┘
```

## API Flow Détaillé

### 1. Créer un tournoi
```
POST /api/tournaments
{
  name: "Open Evo 2024",
  format: "bracket" | "swiss",
  created_by: "uuid-user"
}
→ Response: Tournament object
```

### 2. Ajouter des participants
```
POST /api/participants  (to be implemented)
{
  tournament_id: "uuid-tournament",
  name: "Player Name",
  seed?: 1
}
```

### 3. Créer des matchs
```
POST /api/matches  (to be implemented)
{
  tournament_id: "uuid",
  participant_1_id: "uuid",
  participant_2_id: "uuid",
  round: 1,
  bracket_type: "upper" | "lower" | null
}
```

### 4. Faire un pronostic
```
POST /api/predictions
{
  user_id: "uuid-user",
  match_id: "uuid-match",
  predicted_winner_id: "uuid-participant"
}
```

### 5. Récupérer le score
```
GET /api/users/:user_id/tournament/:tournament_id/score
→ Response: {
  total_points: 150,
  correct_predictions: 8,
  total_predictions: 10
}
```
