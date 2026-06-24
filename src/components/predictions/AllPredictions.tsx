import { useState, useEffect, useMemo } from 'react';
import { MATCHES, ROUND_LABELS } from '../../data/bracket';
import { TEAM_MAP, ALL_PLAYERS } from '../../data/teams';
import { resolveAllTeams } from '../../data/resolveTeams';
import { MatchPrediction, MatchResult, TournamentPrediction, TournamentResult } from '../../lib/types';
import { getAllMatchPredictions, getAllTournamentPredictions, getAllUsers } from '../../lib/firebase';

interface AllPredictionsProps {
  currentUser: string;
  matchResults: MatchResult[];
  tournamentResult: TournamentResult | null;
}

export function AllPredictions({ currentUser, matchResults, tournamentResult }: AllPredictionsProps) {
  const [users, setUsers] = useState<string[]>([]);
  const [matchPreds, setMatchPreds] = useState<MatchPrediction[]>([]);
  const [tourneyPreds, setTourneyPreds] = useState<TournamentPrediction[]>([]);
  const [selectedUser, setSelectedUser] = useState(currentUser);
  const [loading, setLoading] = useState(true);

  const resolved = useMemo(() => resolveAllTeams(matchResults), [matchResults]);

  useEffect(() => {
    Promise.all([getAllUsers(), getAllMatchPredictions(), getAllTournamentPredictions()]).then(
      ([u, mp, tp]) => {
        setUsers(u.map(usr => usr.odName));
        setMatchPreds(mp);
        setTourneyPreds(tp);
        setLoading(false);
      },
    );
  }, []);

  const userMatchPreds = useMemo(
    () => matchPreds.filter(p => p.odName === selectedUser),
    [matchPreds, selectedUser],
  );
  const predMap = useMemo(
    () => new Map(userMatchPreds.map(p => [p.matchId, p])),
    [userMatchPreds],
  );
  const userTourneyPred = useMemo(
    () => tourneyPreds.find(p => p.odName === selectedUser),
    [tourneyPreds, selectedUser],
  );

  if (loading) {
    return <div className="text-center text-cdl-muted py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-white mb-4">Pronos</h1>

      {/* User selector */}
      <div className="flex gap-2 flex-wrap mb-6">
        {users.map(u => (
          <button
            key={u}
            onClick={() => setSelectedUser(u)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold border-none cursor-pointer transition-colors ${
              selectedUser === u
                ? 'bg-cdl-accent text-cdl-dark'
                : 'bg-cdl-card text-cdl-muted hover:text-white'
            }`}
          >
            {u}{u === currentUser ? ' (toi)' : ''}
          </button>
        ))}
      </div>

      {/* Tournament predictions */}
      {userTourneyPred && (
        <div className="bg-cdl-card border border-cdl-border rounded-xl p-4 mb-6">
          <h2 className="text-sm font-bold text-white mb-3">Pronos Tournoi</h2>
          <div className="space-y-2">
            <TourneyRow label="Vainqueur" value={userTourneyPred.winnerId} type="team" result={tournamentResult?.winnerId} />
            <TourneyRow label="MVP" value={userTourneyPred.mvpId} type="player" result={tournamentResult?.mvpId} />
            <TourneyRow label="Plus de kills" value={userTourneyPred.mostKillsId} type="player" result={tournamentResult?.mostKillsId} />
            <TourneyRow label="Meilleur KDA" value={userTourneyPred.bestKdaId} type="player" result={tournamentResult?.bestKdaId} />
            <TourneyRow label="Plus de degats" value={userTourneyPred.mostDamageId} type="player" result={tournamentResult?.mostDamageId} />
          </div>
        </div>
      )}

      {/* Match predictions */}
      <h2 className="text-sm font-bold text-white mb-3">Pronos Matchs</h2>
      <div className="space-y-3">
        {MATCHES.map(match => {
          const pred = predMap.get(match.id);
          const teams = resolved.get(match.id);
          const t1 = teams?.team1 ? TEAM_MAP.get(teams.team1) : null;
          const t2 = teams?.team2 ? TEAM_MAP.get(teams.team2) : null;
          const result = matchResults.find(r => r.matchId === match.id);

          if (!t1 && !t2) return null;

          return (
            <div key={match.id} className={`bg-cdl-card border rounded-lg p-3 ${pred ? 'border-cdl-border' : 'border-cdl-border/30 opacity-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-cdl-muted uppercase">{ROUND_LABELS[match.round]}</span>
                {result && <span className="text-[10px] text-cdl-accent">Termine</span>}
              </div>

              {pred ? (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {TEAM_MAP.get(pred.winnerId)?.logo && (
                        <img src={TEAM_MAP.get(pred.winnerId)!.logo} alt="" className="w-5 h-5 object-contain" />
                      )}
                      <span className="text-sm font-bold text-white">
                        {TEAM_MAP.get(pred.winnerId)?.displayName}
                      </span>
                      <span className="text-sm text-cdl-accent font-bold">
                        {pred.score.team1} - {pred.score.team2}
                      </span>
                    </div>
                    {result && (
                      <div className="text-right">
                        <span className={`text-xs font-bold ${pred.winnerId === result.winnerId ? 'text-cdl-accent' : 'text-cdl-red'}`}>
                          {pred.winnerId === result.winnerId ? '✓' : '✗'}
                        </span>
                        <span className="text-xs text-cdl-muted ml-1">
                          ({result.score.team1}-{result.score.team2})
                        </span>
                      </div>
                    )}
                  </div>

                  {pred.mapPredictions.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {pred.mapPredictions
                        .sort((a, b) => a.mapNumber - b.mapNumber)
                        .map(mp => {
                          const mapResult = result?.mapResults.find(r => r.mapNumber === mp.mapNumber);
                          const correct = mapResult && mp.winnerId === mapResult.winnerId;
                          const wrong = mapResult && mp.winnerId !== mapResult.winnerId;
                          return (
                            <div
                              key={mp.mapNumber}
                              className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                correct ? 'bg-cdl-accent/20 text-cdl-accent' :
                                wrong ? 'bg-cdl-red/20 text-cdl-red' :
                                'bg-cdl-dark text-cdl-muted'
                              }`}
                            >
                              M{mp.mapNumber}: {TEAM_MAP.get(mp.winnerId)?.abbreviation}
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-cdl-muted italic">Pas de prono</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TourneyRow({ label, value, type, result }: {
  label: string;
  value: string;
  type: 'team' | 'player';
  result?: string;
}) {
  const display = type === 'team'
    ? TEAM_MAP.get(value)?.name
    : ALL_PLAYERS.find(p => p.id === value)?.gamertag;
  const logo = type === 'team' ? TEAM_MAP.get(value)?.logo : undefined;
  const isCorrect = result && value === result;
  const isWrong = result && value !== result;

  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-xs text-cdl-muted">{label}</span>
      <div className="flex items-center gap-2">
        {logo && <img src={logo} alt="" className="w-4 h-4 object-contain" />}
        <span className="text-xs font-semibold text-white">{display || '—'}</span>
        {isCorrect && <span className="text-cdl-accent text-xs">✓</span>}
        {isWrong && <span className="text-cdl-red text-xs">✗</span>}
      </div>
    </div>
  );
}
