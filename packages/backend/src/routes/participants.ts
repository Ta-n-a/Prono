import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const participantsRouter = Router();

const createParticipantSchema = Joi.object({
  tournament_id: Joi.string().uuid().required(),
  name: Joi.string().required().min(2).max(255),
  seed: Joi.number().integer().min(1).allow(null),
});

// CREATE - Ajouter un participant
participantsRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createParticipantSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { tournament_id, name, seed } = value;
    const id = uuidv4();

    await query(
      `INSERT INTO participants (id, tournament_id, name, seed)
       VALUES ($1, $2, $3, $4)`,
      [id, tournament_id, name, seed || null]
    );

    const result = await query('SELECT * FROM participants WHERE id = $1', [id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// READ - Lister les participants d'un tournoi
participantsRouter.get('/tournament/:tournament_id', async (req, res, next) => {
  try {
    const { tournament_id } = req.params;
    const result = await query(
      'SELECT * FROM participants WHERE tournament_id = $1 ORDER BY seed, created_at',
      [tournament_id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// READ - Un participant
participantsRouter.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM participants WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Participant not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// UPDATE
participantsRouter.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, seed } = req.body;

    const result = await query(
      `UPDATE participants 
       SET name = COALESCE($1, name), 
           seed = COALESCE($2, seed)
       WHERE id = $3
       RETURNING *`,
      [name || null, seed || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Participant not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE
participantsRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM participants WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Participant not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
