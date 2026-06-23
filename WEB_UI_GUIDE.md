# Guide d'Utilisation - Interface Web 🎮

Cette page explique comment utiliser l'interface web de Prono pour créer et gérer des tournois.

## 📍 Navigation

### Page d'Accueil (`/`)
La page d'accueil affiche :
- Un bouton **"🚀 Créer un tournoi"** en haut
- Une liste des tournois récents
- Pour chaque tournoi : buttons "⚙️ Gérer" et "👁️ Voir les résultats"

### Créer un Tournoi

1. Cliquez sur le bouton **"🚀 Créer un tournoi"** sur la page d'accueil
2. Un formulaire apparaît avec les champs suivants:
   - **Nom du tournoi** (obligatoire) - ex: "Street Fighter 6 Championship"
   - **Description** (optionnel) - détails sur le tournoi
   - **Format** (dropdown) :
     - `Bracket (Double Élimination)` - Recommended pour les tournois classiques
     - `Swiss Round` - Pour les tournois équilibrés
3. Cliquez **"Créer le tournoi"**
4. Vous êtes automatiquement redirigé vers la **page d'administration**

---

## ⚙️ Page d'Administration (`/tournaments/:id/admin`)

C'est l'interface principale pour gérer un tournoi. Elle est organisée en 4 onglets.

### 📊 Onglet "Aperçu"

Affiche un résumé statistique du tournoi:
- Nombre de participants
- Nombre d'équipes
- Nombre de matchs terminés
- Un guide des prochaines étapes

**Actions disponibles**: Voir les autres onglets pour ajouter des données

### 👥 Onglet "Participants"

Gère les joueurs/participants du tournoi.

#### Ajouter un participant
1. Entrez le nom du participant dans le champ
2. Cliquez **"Ajouter"**
3. Le participant apparaît dans la liste avec un numéro

#### Retirer un participant
- Cliquez **"Supprimer"** à côté du nom

**Notes**:
- L'ordre d'ajout détermine le seed initial
- Les participants peuvent être assignés à des équipes
- Un participant peut ne pas être dans une équipe

### 🏆 Onglet "Équipes"

Gère les équipes du tournoi et leurs membres.

#### Créer une équipe
1. Entrez le **nom de l'équipe** (ex: "Team Alpha")
2. Sélectionnez une **couleur** avec le sélecteur
3. Cliquez **"Créer l'équipe"**
4. L'équipe apparaît dans la liste avec sa couleur

#### Ajouter des participants à une équipe
*(Fonctionnalité avancée - à implémenter dans l'UI)*
- Pour l'instant, utilisez l'API ou l'interface sera améliorée

#### Supprimer une équipe
- Cliquez **"Supprimer"** sur la carte d'équipe

**Notes**:
- Les équipes sont optionnelles
- Les participants peuvent être seuls ou en équipes
- La couleur est utilisée pour l'affichage

### ⚔️ Onglet "Matchs"

Gère les matchs du tournoi.

#### Générer les matchs
- Cliquez **"Générer les matchs"** (à implémenter)
- Le système génère automatiquement les matchs selon le format

#### Voir les matchs
- Les matchs apparaissent dans un format bracket ou Swiss
- Chaque match montre :
  - Les deux participants
  - Le statut (Pending/En cours/Complété)
  - Le gagnant (si le match est terminé)

#### Marquer un résultat
*(Interface en développement)*
- Cliquez sur le gagnant
- Les pronostics sont automatiquement mis à jour
- Les points sont attribués

### 📋 Lien de Partage

En haut de la page:
- Bouton **"📋 Copier le lien de partage"**
- Le lien public : `http://localhost:3000/tournaments/:id/results`

**Utilisations**:
- Partagez avec les parieurs pour qu'ils voient les résultats
- Aucune authentification requise
- La page se met à jour automatiquement

---

## 👁️ Page des Résultats Publics (`/tournaments/:id/results`)

C'est la page que vous partagez avec les spectateurs.

### Fonctionnalités

**Auto-refresh** : La page se met à jour toutes les 10 secondes

**Deux onglets** :

1. **⚔️ Matchs** : Affiche tous les matchs du tournoi
   - Groupés par round
   - Les gagnants sont mis en surbrillance en vert ✓
   - Statut visuel (brouillon/en cours/complété)

2. **🏆 Classement** : Leaderboard des parieurs
   - Rang avec médailles (🥇🥈🥉)
   - Nom du parieur
   - Points totaux (gros chiffre bleu)
   - Nombre de prédictions correctes
   - Total de prédictions

### Exemple visuel

```
┌─ Round 1 ─────────────────────────────┐
│ Ryu                    VS      Ken      │
│ ✓ Gagnant                             │
│                                         │
│ Chun-Li               VS      Guile    │
│ (Match en attente)                     │
└─────────────────────────────────────────┘
```

---

## 🔄 Workflow Complet

### Scénario : Organiser un tournament Fighting Game

1. **Créer le tournoi**
   - Cliquez "🚀 Créer un tournoi"
   - Nom: "Street Fighter 6 Championship"
   - Format: "Bracket (Double Élimination)"

2. **Ajouter les participants**
   - Onglet "Participants"
   - Ajoutez les joueurs: Ryu, Ken, Chun-Li, Guile, Cammy, M. Bison

3. **Créer les équipes (optionnel)**
   - Onglet "Équipes"
   - Créez 3 équipes :
     - "Team Red" (#FF6B6B)
     - "Team Blue" (#4ECDC4)
     - "Team Green" (#95E1D3)
   - Assignez 2 joueurs par équipe

4. **Générer les matchs**
   - Onglet "Matchs"
   - Cliquez "Générer les matchs"

5. **Partagez avec les parieurs**
   - Copier le lien public
   - Envoyez-le à vos amis/spectateurs
   - Ils peuvent voir les matchs et faire des pronostics

6. **Mettre à jour les résultats**
   - Dans l'admin, marquez les gagnants des matchs
   - Les prédictions sont auto-mises à jour
   - Les points sont attribués
   - Les résultats publics se mettent à jour automatiquement

---

## 🎮 Faire des Pronostics

*(Interface en développement)*

Sur la page publique ou dédiée aux pronostics :
1. Regardez les matchs disponibles
2. Cliquez sur le participant que vous pensez être le gagnant
3. Votre prédiction est enregistrée
4. Quand le match se termine, vous gagnez/perdez des points
   - ✓ Correct = 10 points
   - ✗ Incorrect = 0 points

---

## ⚙️ Paramètres & Configuration

### Statut du tournoi
- **Brouillon** (📝) : Configuration en cours, pas de matchs publics
- **En cours** (🔴) : Des matchs ont été marqués comme complétés
- **Terminé** (✅) : Tous les matchs sont terminés

### Couleurs des équipes
- Cliquez sur le sélecteur de couleur pour en choisir une
- La couleur apparaît sur la carte de l'équipe et sur les résultats

### Scoring
- Système par défaut : 10 points pour une bonne prédiction
- Configurable via l'API (voir API_TESTING.md)

---

## 🐛 Troubleshooting

### Le tournoi n'apparaît pas après création
- Vérifiez que le serveur backend fonctionne (http://localhost:5000/health)
- Rechargez la page d'accueil

### Les résultats ne se mettent pas à jour
- Attendez 10 secondes (auto-refresh)
- Ou rechargez la page manuellement

### Erreur "Cannot GET /..."
- Vérifiez l'URL et l'ID du tournoi
- Le tournoi existe-t-il? (check page d'accueil)

### Les participants n'apparaissent pas
- Assurez-vous de les avoir ajoutés dans l'onglet "Participants"
- Rechargez la page d'admin

---

## 💡 Conseils

1. **Organisez avant de partager**
   - Créez tous les participants et équipes
   - Générez les matchs
   - PUIS partagez le lien

2. **Utilisez des noms significatifs**
   - "Team Alpha" vs "T1" - soyez clair
   - "SF6 Championship Round 1" vs "Tournoi" - contexte

3. **Mettez à jour régulièrement**
   - Après chaque match, marquez le gagnant
   - Les spectateurs verront les résultats en temps réel

4. **Testez avant de partager**
   - Créez un petit tournoi test
   - Vérifiez que tout fonctionne

---

## 📱 Version Mobile

L'interface est responsive et fonctionne sur mobile.
Les boutons peuvent être petits - utilisez l'interface desktop pour la gestion.

---

**Bon tournoi!** 🎮✨
