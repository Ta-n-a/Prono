export interface Player {
  id: string;
  gamertag: string;
  teamId: string;
}

export interface Team {
  id: string;
  name: string;
  displayName: string;
  abbreviation: string;
  city: string;
  seed: number;
  color: string;
  logo?: string;
  players: Player[];
}

export type GameMode = 'Hardpoint' | 'S&D' | 'Overload';

export interface MapGame {
  mapNumber: number;
  mode: GameMode;
}

export type Round =
  | 'WR1' | 'WR2' | 'WF'
  | 'ER1' | 'ER2' | 'ER3' | 'ER4' | 'EF'
  | 'GF';

export interface Match {
  id: string;
  round: Round;
  matchNumber: number;
  team1Id: string | null;
  team2Id: string | null;
  scheduledTime: string;
  bestOf: 5 | 7;
  maps: MapGame[];
  sourceMatch1?: string;
  sourceMatch2?: string;
  sourceType1?: 'winner' | 'loser';
  sourceType2?: 'winner' | 'loser';
  polymarketOdds?: { team1: number; team2: number };
}

export interface MatchResult {
  matchId: string;
  winnerId: string;
  score: { team1: number; team2: number };
  mapResults: MapResult[];
}

export interface MapResult {
  mapNumber: number;
  winnerId: string;
}

export interface MatchPrediction {
  odName: string;
  matchId: string;
  winnerId: string;
  score: { team1: number; team2: number };
  mapPredictions: MapPredictionItem[];
  timestamp: number;
}

export interface MapPredictionItem {
  mapNumber: number;
  winnerId: string;
}

export interface TournamentPrediction {
  odName: string;
  winnerId: string;
  mvpId: string;
  mostKillsId: string;
  bestKdaId: string;
  mostDamageId: string;
  timestamp: number;
}

export interface TournamentResult {
  winnerId: string;
  mvpId: string;
  mostKillsId: string;
  bestKdaId: string;
  mostDamageId: string;
}

export interface UserProfile {
  odName: string;
  isAdmin: boolean;
  createdAt: number;
}

export interface LeaderboardEntry {
  odName: string;
  totalPoints: number;
  matchPoints: number;
  mapPoints: number;
  tournamentPoints: number;
  correctPredictions: number;
  totalPredictions: number;
}
