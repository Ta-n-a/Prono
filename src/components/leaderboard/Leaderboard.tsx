import { useMemo, useState, useEffect } from 'react';
import {
  MatchResult,
  TournamentResult,
  LeaderboardEntry,
} from '../../lib/types';
import { buildLeaderboard } from '../../data/scoring';
import { getAllUsers } from '../../lib/firebase';
import { useAllPredictions } from '../../hooks/usePredictions';

interface LeaderboardProps {
  matchResults: MatchResult[];
  tournamentResult: TournamentResult | null;
  currentUser: string;
}

export function Leaderboard({ matchResults, tournamentResult, currentUser }: LeaderboardProps) {
  const { matchPredictions, tournamentPredictions, loading, refresh } = useAllPredictions();
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    getAllUsers().then(u => setUsers(u.map(usr => usr.odName)));
  }, []);

  const entries = useMemo(() => {
    if (!users.length) return [];
    return buildLeaderboard(
      users,
      matchPredictions,
      matchResults,
      tournamentPredictions,
      tournamentResult,
    );
  }, [users, matchPredictions, matchResults, tournamentPredictions, tournamentResult]);

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Classement</h1>
        <button
          onClick={refresh}
          className="text-xs text-cdl-accent bg-cdl-accent/10 px-3 py-1.5 rounded-lg hover:bg-cdl-accent/20 transition-colors cursor-pointer border-none"
        >
          Rafraichir
        </button>
      </div>

      {loading ? (
        <div className="text-center text-cdl-muted py-12">Chargement...</div>
      ) : entries.length === 0 ? (
        <div className="text-center text-cdl-muted py-12">
          <p className="text-lg mb-2">Pas encore de joueurs</p>
          <p className="text-sm">Invite tes potes a faire leurs pronos!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry, index) => (
            <LeaderboardRow
              key={entry.odName}
              entry={entry}
              rank={index + 1}
              isCurrentUser={entry.odName === currentUser}
            />
          ))}
        </div>
      )}

      <div className="mt-8 bg-cdl-card border border-cdl-border rounded-xl p-4">
        <h3 className="text-sm font-semibold text-white mb-3">Bareme des points</h3>
        <div className="space-y-1.5 text-xs text-cdl-muted">
          <div className="flex justify-between">
            <span>Bon vainqueur du match</span>
            <span className="text-cdl-text">10 × cote</span>
          </div>
          <div className="flex justify-between">
            <span>Bonus score exact</span>
            <span className="text-cdl-text">+50%</span>
          </div>
          <div className="flex justify-between">
            <span>Bonne prediction map</span>
            <span className="text-cdl-text">5 pts</span>
          </div>
          <div className="flex justify-between">
            <span>Vainqueur du tournoi</span>
            <span className="text-cdl-gold">150 pts</span>
          </div>
          <div className="flex justify-between">
            <span>MVP / Stats leaders</span>
            <span className="text-cdl-gold">50 pts chacun</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaderboardRow({
  entry,
  rank,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  rank: number;
  isCurrentUser: boolean;
}) {
  const rankColors: Record<number, string> = {
    1: 'text-cdl-gold',
    2: 'text-cdl-silver',
    3: 'text-cdl-bronze',
  };

  return (
    <div
      className={`
        flex items-center gap-3 p-3 rounded-xl border transition-all
        ${isCurrentUser
          ? 'bg-cdl-accent/10 border-cdl-accent/30'
          : 'bg-cdl-card border-cdl-border'}
      `}
    >
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
        ${rank <= 3 ? 'bg-cdl-dark' : ''}
        ${rankColors[rank] || 'text-cdl-muted'}
      `}>
        {rank}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`font-semibold text-sm truncate ${isCurrentUser ? 'text-cdl-accent' : 'text-white'}`}>
            {entry.odName}
          </span>
          {isCurrentUser && (
            <span className="text-[10px] bg-cdl-accent/20 text-cdl-accent px-1.5 py-0.5 rounded">
              TOI
            </span>
          )}
        </div>
        <div className="flex gap-3 text-[10px] text-cdl-muted mt-0.5">
          <span>Matchs: {entry.matchPoints}</span>
          <span>Maps: {entry.mapPoints}</span>
          <span>Tournoi: {entry.tournamentPoints}</span>
        </div>
      </div>

      <div className="text-right">
        <div className="text-lg font-bold text-white">{entry.totalPoints}</div>
        <div className="text-[10px] text-cdl-muted">
          {entry.correctPredictions}/{entry.totalPredictions} corrects
        </div>
      </div>
    </div>
  );
}
