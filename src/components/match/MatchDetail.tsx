import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MATCH_MAP, ROUND_LABELS } from '../../data/bracket';
import { resolveAllTeams } from '../../data/resolveTeams';
import { TEAM_MAP } from '../../data/teams';
import { MatchPrediction, MatchResult, MapPredictionItem } from '../../lib/types';

import { useMatchPrediction } from '../../hooks/usePredictions';
import { TeamBadge } from '../ui/TeamBadge';

interface MatchDetailProps {
  odName: string;
  results: MatchResult[];
  onPredictionSaved?: () => void;
}

export function MatchDetail({ odName, results, onPredictionSaved }: MatchDetailProps) {
  const { matchId } = useParams<{ matchId: string }>();
  const match = matchId ? MATCH_MAP.get(matchId) : null;

  const resultMap = useMemo(() => new Map(results.map(r => [r.matchId, r])), [results]);
  const allResolved = useMemo(() => resolveAllTeams(results), [results]);

  const resolvedTeam1Id = matchId ? (allResolved.get(matchId)?.team1 ?? null) : null;
  const resolvedTeam2Id = matchId ? (allResolved.get(matchId)?.team2 ?? null) : null;

  const team1 = resolvedTeam1Id ? TEAM_MAP.get(resolvedTeam1Id) : null;
  const team2 = resolvedTeam2Id ? TEAM_MAP.get(resolvedTeam2Id) : null;

  const { prediction, save } = useMatchPrediction(odName, matchId || '');
  const matchResult = matchId ? resultMap.get(matchId) : null;

  const [winnerId, setWinnerId] = useState('');
  const [score, setScore] = useState({ team1: 3, team2: 0 });
  const [mapPreds, setMapPreds] = useState<MapPredictionItem[]>([]);

  useEffect(() => {
    if (prediction) {
      setWinnerId(prediction.winnerId);
      setScore(prediction.score);
      setMapPreds(prediction.mapPredictions);
    } else if (match) {
      setMapPreds(match.maps.map(m => ({ mapNumber: m.mapNumber, winnerId: '' })));
    }
  }, [prediction, match]);

  if (!match || !matchId) {
    return (
      <div className="p-8 text-center">
        <p className="text-cdl-muted">Match non trouve</p>
        <Link to="/bracket" className="text-cdl-accent">Retour au bracket</Link>
      </div>
    );
  }

  const isLocked = new Date(match.scheduledTime).getTime() <= Date.now();

  const totalMapsPlayed = score.team1 + score.team2;

  const possibleScores = winnerId
    ? generateScores(winnerId, resolvedTeam1Id, match.bestOf)
    : [];

  const handleSave = async () => {
    if (!winnerId || !score) return;
    const pred: MatchPrediction = {
      odName,
      matchId,
      winnerId,
      score,
      mapPredictions: mapPreds.filter(p => p.winnerId),
      timestamp: Date.now(),
    };
    await save(pred);
    onPredictionSaved?.();
  };

  const hasChanges = () => {
    if (!prediction) return winnerId !== '';
    return (
      prediction.winnerId !== winnerId ||
      prediction.score.team1 !== score.team1 ||
      prediction.score.team2 !== score.team2 ||
      JSON.stringify(prediction.mapPredictions) !== JSON.stringify(mapPreds.filter(p => p.winnerId))
    );
  };

  const time = new Date(match.scheduledTime);

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <Link to="/bracket" className="text-cdl-accent text-sm mb-4 inline-block no-underline hover:underline">
        &larr; Retour au bracket
      </Link>

      <div className="bg-cdl-card border border-cdl-border rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-cdl-darker px-4 py-3 text-center">
          <div className="text-xs text-cdl-muted mb-1">
            {ROUND_LABELS[match.round]} &bull; BO{match.bestOf}
          </div>
          <div className="text-xs text-cdl-muted">
            {time.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} a{' '}
            {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
          </div>
          {match.polymarketOdds && (
            <div className="text-xs text-cdl-blue mt-1">
              Cotes: {team1?.abbreviation} {match.polymarketOdds.team1.toFixed(2)}x
              &bull; {team2?.abbreviation} {match.polymarketOdds.team2.toFixed(2)}x
            </div>
          )}
        </div>

        {isLocked && !matchResult && (
          <div className="bg-cdl-gold/10 px-4 py-2 text-center">
            <span className="text-cdl-gold text-sm font-semibold">Pronos verrouilles — match en cours ou termine</span>
          </div>
        )}

        {matchResult && (
          <div className="bg-cdl-accent/10 px-4 py-2 text-center">
            <span className="text-cdl-accent text-sm font-semibold">
              Resultat: {TEAM_MAP.get(matchResult.winnerId)?.abbreviation} gagne{' '}
              {matchResult.score.team1}-{matchResult.score.team2}
            </span>
          </div>
        )}

        <div className="p-4 space-y-5">
          {/* Winner prediction */}
          <div>
            <label className="text-xs font-semibold text-cdl-muted uppercase tracking-wider block mb-2">
              Vainqueur
            </label>
            <div className="flex flex-col gap-2">
              {team1 && (
                <TeamBadge
                  team={team1}
                  onClick={isLocked ? undefined : () => {
                    setWinnerId(team1.id);
                    setScore({ team1: 3, team2: 0 });
                  }}
                  selected={winnerId === team1.id}
                  dimmed={winnerId !== '' && winnerId !== team1.id}
                  showSeed
                />
              )}
              {team2 && (
                <TeamBadge
                  team={team2}
                  onClick={isLocked ? undefined : () => {
                    setWinnerId(team2.id);
                    setScore({ team1: 0, team2: 3 });
                  }}
                  selected={winnerId === team2.id}
                  dimmed={winnerId !== '' && winnerId !== team2.id}
                  showSeed
                />
              )}
              {(!team1 || !team2) && (
                <p className="text-cdl-muted text-sm italic">
                  En attente du resultat des matchs precedents
                </p>
              )}
            </div>
          </div>

          {/* Score prediction */}
          {winnerId && possibleScores.length > 0 && (
            <div className={isLocked ? 'opacity-50 pointer-events-none' : ''}>
              <label className="text-xs font-semibold text-cdl-muted uppercase tracking-wider block mb-2">
                Score
              </label>
              <div className="flex gap-2 flex-wrap">
                {possibleScores.map(s => {
                  const isSelected = score.team1 === s.team1 && score.team2 === s.team2;
                  return (
                    <button
                      key={`${s.team1}-${s.team2}`}
                      onClick={() => {
                        setScore(s);
                        const mapsPlayed = s.team1 + s.team2;
                        setMapPreds(prev => prev.map(p => {
                          if (p.mapNumber === mapsPlayed) return { ...p, winnerId };
                          return { ...p, winnerId: '' };
                        }));
                      }}
                      className={`
                        px-4 py-2 rounded-lg border text-sm font-bold transition-all cursor-pointer
                        ${isSelected
                          ? 'bg-cdl-accent/15 border-cdl-accent text-cdl-accent'
                          : 'bg-cdl-dark border-cdl-border text-cdl-muted hover:border-cdl-accent/30'}
                      `}
                    >
                      {s.team1} - {s.team2}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Map predictions */}
          {winnerId && team1 && team2 && totalMapsPlayed > 0 && (
            <div className={isLocked ? 'opacity-50 pointer-events-none' : ''}>
              <label className="text-xs font-semibold text-cdl-muted uppercase tracking-wider block mb-2">
                Vainqueur par map (+5 pts/map)
              </label>
              <div className="space-y-2">
                {match.maps.filter(m => m.mapNumber <= totalMapsPlayed).map(map => {
                  const mapPred = mapPreds.find(p => p.mapNumber === map.mapNumber);
                  const mapResult = matchResult?.mapResults.find(r => r.mapNumber === map.mapNumber);
                  const isLastMap = map.mapNumber === totalMapsPlayed;

                  const t1Wins = mapPreds.filter(p => p.winnerId === team1.id && p.mapNumber < totalMapsPlayed && p.mapNumber !== map.mapNumber).length;
                  const t2Wins = mapPreds.filter(p => p.winnerId === team2.id && p.mapNumber < totalMapsPlayed && p.mapNumber !== map.mapNumber).length;
                  const t1MaxWins = winnerId === team1.id ? score.team1 - 1 : score.team1;
                  const t2MaxWins = winnerId === team2.id ? score.team2 - 1 : score.team2;
                  const t1Full = t1Wins >= t1MaxWins && mapPred?.winnerId !== team1.id;
                  const t2Full = t2Wins >= t2MaxWins && mapPred?.winnerId !== team2.id;

                  return (
                    <div key={map.mapNumber} className="flex items-center gap-2 bg-cdl-dark rounded-lg p-2">
                      <div className="w-16 text-center">
                        <div className="text-xs font-semibold text-cdl-muted">Map {map.mapNumber}</div>
                        <div className="text-[10px] text-cdl-blue">{map.mode}</div>
                      </div>
                      {isLastMap ? (
                        <div className="flex-1 py-1.5 rounded text-xs font-semibold bg-cdl-accent/15 border border-cdl-accent text-cdl-accent text-center">
                          {TEAM_MAP.get(winnerId)?.abbreviation} (auto)
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              if (t1Full) return;
                              setMapPreds(prev =>
                                prev.map(p => p.mapNumber === map.mapNumber
                                  ? { ...p, winnerId: p.winnerId === team1.id ? '' : team1.id }
                                  : p)
                              );
                            }}
                            className={`
                              flex-1 py-1.5 rounded text-xs font-semibold border transition-all
                              ${t1Full ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                              ${mapPred?.winnerId === team1.id
                                ? 'bg-cdl-accent/15 border-cdl-accent text-cdl-accent'
                                : 'bg-cdl-card border-cdl-border text-cdl-muted hover:border-cdl-accent/30'}
                              ${mapResult ? (mapResult.winnerId === team1.id ? 'ring-1 ring-cdl-accent' : '') : ''}
                            `}
                          >
                            {team1.abbreviation}
                          </button>
                          <button
                            onClick={() => {
                              if (t2Full) return;
                              setMapPreds(prev =>
                                prev.map(p => p.mapNumber === map.mapNumber
                                  ? { ...p, winnerId: p.winnerId === team2.id ? '' : team2.id }
                                  : p)
                              );
                            }}
                            className={`
                              flex-1 py-1.5 rounded text-xs font-semibold border transition-all
                              ${t2Full ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                              ${mapPred?.winnerId === team2.id
                                ? 'bg-cdl-accent/15 border-cdl-accent text-cdl-accent'
                                : 'bg-cdl-card border-cdl-border text-cdl-muted hover:border-cdl-accent/30'}
                              ${mapResult ? (mapResult.winnerId === team2.id ? 'ring-1 ring-cdl-accent' : '') : ''}
                            `}
                          >
                            {team2.abbreviation}
                          </button>
                        </>
                      )}
                      {mapResult && (
                        <div className="w-6 text-center">
                          {mapPred?.winnerId === mapResult.winnerId
                            ? <span className="text-cdl-accent text-sm">✓</span>
                            : <span className="text-cdl-red text-sm">✗</span>
                          }
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Save button */}
          {winnerId && team1 && team2 && !isLocked && (
            <button
              onClick={handleSave}
              disabled={!hasChanges()}
              className={`
                w-full py-3 rounded-lg font-bold text-sm transition-all cursor-pointer
                ${hasChanges()
                  ? 'bg-cdl-accent text-cdl-dark hover:bg-cdl-accent-dim'
                  : 'bg-cdl-border text-cdl-muted cursor-not-allowed'}
              `}
            >
              {prediction ? 'Mettre a jour mon prono' : 'Valider mon prono'}
            </button>
          )}

          {prediction && !hasChanges() && !isLocked && (
            <p className="text-center text-xs text-cdl-accent">Prono enregistre ✓</p>
          )}
        </div>
      </div>
    </div>
  );
}

function generateScores(
  winnerId: string,
  team1Id: string | null,
  bestOf: 5 | 7,
): { team1: number; team2: number }[] {
  const winScore = bestOf === 7 ? 4 : 3;
  const scores: { team1: number; team2: number }[] = [];
  const isTeam1Winner = winnerId === team1Id;

  for (let loserScore = 0; loserScore < winScore; loserScore++) {
    scores.push({
      team1: isTeam1Winner ? winScore : loserScore,
      team2: isTeam1Winner ? loserScore : winScore,
    });
  }

  return scores;
}
