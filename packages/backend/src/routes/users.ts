import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const usersRouter = Router();

const createUserSchema = Joi.object({
  username: Joi.string().required().min(3).max(255),
  email: Joi.string().email().required(),
  password: Joi.string().required().min(6),
});

// Create user
usersRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createUserSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { username, email, password } = value;
    const id = uuidv4();
    // Note: In production, use bcrypt for password hashing
    const passwordHash = Buffer.from(password).toString('base64');

    try {
      await query(
        `INSERT INTO users (id, username, email, password_hash)
         VALUES ($1, $2, $3, $4)`,
        [id, username, email, passwordHash]
      );

      const result = await query(
        'SELECT id, username, email, created_at, updated_at FROM users WHERE id = $1',
        [id]
      );
      res.status(201).json(result.rows[0]);
    } catch (err: any) {
      if (err.constraint === 'users_username_key') {
        return res.status(409).json({ error: 'Username already exists' });
      }
      if (err.constraint === 'users_email_key') {
        return res.status(409).json({ error: 'Email already exists' });
      }
      throw err;
    }
  } catch (err) {
    next(err);
  }
});

// Get user by ID
usersRouter.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT id, username, email, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Get user's score for a tournament
usersRouter.get('/:user_id/tournament/:tournament_id/score', async (req, res, next) => {
  try {
    const { user_id, tournament_id } = req.params;

    const result = await query(
      `SELECT 
        SUM(COALESCE(p.points_awarded, 0)) as total_points,
        COUNT(CASE WHEN p.is_correct = true THEN 1 END) as correct_predictions,
        COUNT(p.id) as total_predictions
       FROM predictions p
       JOIN matches m ON p.match_id = m.id
       WHERE p.user_id = $1 AND m.tournament_id = $2`,
      [user_id, tournament_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});
