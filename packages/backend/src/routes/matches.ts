import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const matchesRouter = Router();

const createMatchSchema = Joi.object({
  tournament_id: Joi.string().uuid().required(),
  round: Joi.number().integer().required().min(1),
  match_number: Joi.number().integer().required().min(1),
  participant_1_id: Joi.string().uuid().allow(null),
  participant_2_id: Joi.string().uuid().allow(null),
  bracket_type: Joi.string().valid('upper', 'lower').allow(null),
});

// CREATE
matchesRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createMatchSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { tournament_id, round, match_number, participant_1_id, participant_2_id, bracket_type } = value;
    const id = uuidv4();

    await query(
      `INSERT INTO matches (id, tournament_id, round, match_number, participant_1_id, participant_2_id, bracket_type, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')`,
      [id, tournament_id, round, match_number, participant_1_id, participant_2_id, bracket_type]
    );

    const result = await query('SELECT * FROM matches WHERE id = $1', [id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// READ - Lister les matchs d'un tournoi
matchesRouter.get('/tournament/:tournament_id', async (req, res, next) => {
  try {
    const { tournament_id } = req.params;
    const result = await query(
      `SELECT m.*, 
              p1.name as participant_1_name,
              p2.name as participant_2_name,
              pw.name as winner_name
       FROM matches m
       LEFT JOIN participants p1 ON m.participant_1_id = p1.id
       LEFT JOIN participants p2 ON m.participant_2_id = p2.id
       LEFT JOIN participants pw ON m.winner_id = pw.id
       WHERE m.tournament_id = $1
       ORDER BY m.round, m.match_number`,
      [tournament_id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// READ - Un match
matchesRouter.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query(
      `SELECT m.*, 
              p1.name as participant_1_name,
              p2.name as participant_2_name,
              pw.name as winner_name
       FROM matches m
       LEFT JOIN participants p1 ON m.participant_1_id = p1.id
       LEFT JOIN participants p2 ON m.participant_2_id = p2.id
       LEFT JOIN participants pw ON m.winner_id = pw.id
       WHERE m.id = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// UPDATE - Mettre à jour un match (ajouter résultat)
matchesRouter.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { winner_id, status } = req.body;

    const result = await query(
      `UPDATE matches 
       SET winner_id = COALESCE($1, winner_id),
           status = COALESCE($2, status),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [winner_id || null, status || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Si le match a un gagnant, calculer les points des pronostics
    if (winner_id) {
      await updatePredictionScores(id, winner_id);
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE
matchesRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM matches WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Fonction utilitaire: Calculer les points pour les pronostics
async function updatePredictionScores(matchId: string, winnerId: string) {
  try {
    // Récupérer tous les pronostics pour ce match
    const predictions = await query(
      'SELECT id, user_id, predicted_winner_id FROM predictions WHERE match_id = $1',
      [matchId]
    );

    for (const pred of predictions.rows) {
      const isCorrect = pred.predicted_winner_id === winnerId;
      const points = isCorrect ? 10 : 0; // Par défaut 10 points pour une bonne prédiction

      await query(
        `UPDATE predictions 
         SET is_correct = $1, points_awarded = $2, updated_at = CURRENT_TIMESTAMP
         WHERE id = $3`,
        [isCorrect, points, pred.id]
      );
    }
  } catch (err) {
    console.error('Error updating prediction scores:', err);
  }
}
