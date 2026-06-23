import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const predictionsRouter = Router();

const createPredictionSchema = Joi.object({
  user_id: Joi.string().uuid().required(),
  match_id: Joi.string().uuid().required(),
  predicted_winner_id: Joi.string().uuid().allow(null),
});

// Create prediction
predictionsRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createPredictionSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { user_id, match_id, predicted_winner_id } = value;
    const id = uuidv4();

    await query(
      `INSERT INTO predictions (id, user_id, match_id, predicted_winner_id)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, match_id) 
       DO UPDATE SET predicted_winner_id = EXCLUDED.predicted_winner_id, updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [id, user_id, match_id, predicted_winner_id]
    );

    const result = await query('SELECT * FROM predictions WHERE id = $1', [id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Get predictions for a match
predictionsRouter.get('/match/:match_id', async (req, res, next) => {
  try {
    const { match_id } = req.params;
    const result = await query(
      `SELECT p.*, u.username FROM predictions p
       LEFT JOIN users u ON p.user_id = u.id
       WHERE p.match_id = $1
       ORDER BY p.created_at`,
      [match_id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Get user's predictions for a tournament
predictionsRouter.get('/user/:user_id/tournament/:tournament_id', async (req, res, next) => {
  try {
    const { user_id, tournament_id } = req.params;
    const result = await query(
      `SELECT p.*, m.round, m.match_number, pt1.name as participant_1, pt2.name as participant_2
       FROM predictions p
       JOIN matches m ON p.match_id = m.id
       LEFT JOIN participants pt1 ON m.participant_1_id = pt1.id
       LEFT JOIN participants pt2 ON m.participant_2_id = pt2.id
       WHERE p.user_id = $1 AND m.tournament_id = $2
       ORDER BY m.round, m.match_number`,
      [user_id, tournament_id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Delete prediction
predictionsRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM predictions WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Prediction not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
