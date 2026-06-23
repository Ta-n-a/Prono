import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const tournamentsRouter = Router();

// Validation schema
const createTournamentSchema = Joi.object({
  name: Joi.string().required().min(3).max(255),
  description: Joi.string().allow('').max(1000),
  format: Joi.string().required().valid('swiss', 'bracket'),
  created_by: Joi.string().uuid().required(),
});

// Create tournament
tournamentsRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createTournamentSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { name, description, format, created_by } = value;
    const id = uuidv4();

    await query(
      `INSERT INTO tournaments (id, name, description, format, status, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, name, description || null, format, 'draft', created_by]
    );

    const result = await query('SELECT * FROM tournaments WHERE id = $1', [id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Get all tournaments
tournamentsRouter.get('/', async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM tournaments ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Get tournament by ID
tournamentsRouter.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM tournaments WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tournament not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Update tournament
tournamentsRouter.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, status } = req.body;

    const result = await query(
      `UPDATE tournaments 
       SET name = COALESCE($1, name), 
           description = COALESCE($2, description),
           status = COALESCE($3, status),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [name || null, description || null, status || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tournament not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Delete tournament
tournamentsRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM tournaments WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tournament not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
