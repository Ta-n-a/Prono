export type TournamentFormat = 'swiss' | 'bracket';
export type TournamentStatus = 'draft' | 'ongoing' | 'completed';
export type MatchStatus = 'pending' | 'ongoing' | 'completed';
export type BracketType = 'upper' | 'lower' | null;

export interface Tournament {
  id: string;
  name: string;
  description?: string;
  format: TournamentFormat;
  status: TournamentStatus;
  created_by: string;
  created_at: Date;
  updated_at: Date;
}

export interface Participant {
  id: string;
  tournament_id: string;
  user_id?: string;
  name: string;
  seed?: number;
  created_at: Date;
}

export interface Match {
  id: string;
  tournament_id: string;
  round: number;
  match_number: number;
  participant_1_id?: string;
  participant_2_id?: string;
  winner_id?: string;
  bracket_type?: BracketType;
  status: MatchStatus;
  created_at: Date;
  updated_at: Date;
}

export interface Prediction {
  id: string;
  user_id: string;
  match_id: string;
  predicted_winner_id?: string;
  points_awarded: number;
  is_correct?: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ScoringRule {
  id: string;
  tournament_id: string;
  event_type: string;
  points_value: number;
  description?: string;
  created_at: Date;
}

export interface User {
  id: string;
  username: string;
  email: string;
  created_at: Date;
  updated_at: Date;
}
