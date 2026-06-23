import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './db/init';
import { tournamentsRouter } from './routes/tournaments';
import { predictionsRouter } from './routes/predictions';
import { usersRouter } from './routes/users';
import { participantsRouter } from './routes/participants';
import { matchesRouter } from './routes/matches';
import { teamsRouter } from './routes/teams';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Routes
app.use('/api/tournaments', tournamentsRouter);
app.use('/api/predictions', predictionsRouter);
app.use('/api/users', usersRouter);
app.use('/api/participants', participantsRouter);
app.use('/api/matches', matchesRouter);
app.use('/api/teams', teamsRouter);

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal server error',
      status: err.status || 500,
    },
  });
});

// Initialize database and start server
const start = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();
