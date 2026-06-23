import { Router } from 'express';
import { query } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import Joi from 'joi';

export const teamsRouter = Router();

const createTeamSchema = Joi.object({
  tournament_id: Joi.string().uuid().required(),
  name: Joi.string().required().min(2).max(255),
  logo_url: Joi.string().uri().allow(null, ''),
  color: Joi.string().regex(/^#([0-9A-F]{6})$/i).allow(null, ''),
});

// CREATE
teamsRouter.post('/', async (req, res, next) => {
  try {
    const { error, value } = createTeamSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details });

    const { tournament_id, name, logo_url, color } = value;
    const id = uuidv4();

    await query(
      `INSERT INTO teams (id, tournament_id, name, logo_url, color)
       VALUES ($1, $2, $3, $4, $5)`,
      [id, tournament_id, name, logo_url || null, color || null]
    );

    const result = await query('SELECT * FROM teams WHERE id = $1', [id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// READ - Lister les équipes d'un tournoi
teamsRouter.get('/tournament/:tournament_id', async (req, res, next) => {
  try {
    const { tournament_id } = req.params;
    const result = await query(
      `SELECT t.*, 
              COUNT(tm.id) as member_count
       FROM teams t
       LEFT JOIN team_members tm ON t.id = tm.team_id
       WHERE t.tournament_id = $1
       GROUP BY t.id
       ORDER BY t.created_at`,
      [tournament_id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// READ - Une équipe avec ses membres
teamsRouter.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Récupérer l'équipe
    const teamRes = await query('SELECT * FROM teams WHERE id = $1', [id]);
    if (teamRes.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }

    // Récupérer les membres
    const membersRes = await query(
      `SELECT p.* FROM participants p
       JOIN team_members tm ON p.id = tm.participant_id
       WHERE tm.team_id = $1`,
      [id]
    );

    const team = teamRes.rows[0];
    team.members = membersRes.rows;

    res.json(team);
  } catch (err) {
    next(err);
  }
});

// UPDATE
teamsRouter.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, logo_url, color } = req.body;

    const result = await query(
      `UPDATE teams 
       SET name = COALESCE($1, name), 
           logo_url = COALESCE($2, logo_url),
           color = COALESCE($3, color)
       WHERE id = $4
       RETURNING *`,
      [name || null, logo_url || null, color || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE
teamsRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM teams WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// ADD MEMBER TO TEAM
teamsRouter.post('/:team_id/members', async (req, res, next) => {
  try {
    const { team_id } = req.params;
    const { participant_id } = req.body;

    if (!participant_id) {
      return res.status(400).json({ error: 'participant_id required' });
    }

    const id = uuidv4();
    await query(
      `INSERT INTO team_members (id, team_id, participant_id)
       VALUES ($1, $2, $3)`,
      [id, team_id, participant_id]
    );

    res.status(201).json({ id, team_id, participant_id });
  } catch (err: any) {
    if (err.constraint === 'team_members_team_id_participant_id_key') {
      return res.status(409).json({ error: 'Member already in team' });
    }
    next(err);
  }
});

// REMOVE MEMBER FROM TEAM
teamsRouter.delete('/:team_id/members/:participant_id', async (req, res, next) => {
  try {
    const { team_id, participant_id } = req.params;
    const result = await query(
      'DELETE FROM team_members WHERE team_id = $1 AND participant_id = $2 RETURNING id',
      [team_id, participant_id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
