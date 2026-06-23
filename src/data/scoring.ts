import { MatchPrediction, MatchResult, TournamentPrediction, TournamentResult, LeaderboardEntry, Match } from '../lib/types';
import { MATCH_MAP } from './bracket';

const DEFAULT_ODDS = 2.0;

function getOdds(match: Match, teamId: string): number {
  if (!match.polymarketOdds) return DEFAULT_ODDS;
  if (teamId === match.team1Id) return match.polymarketOdds.team1;
  if (teamId === match.team2Id) return match.polymarketOdds.team2;
  return DEFAULT_ODDS;
}

export function calculateMatchPoints(
  prediction: MatchPrediction,
  result: MatchResult,
): number {
  let points = 0;
  const match = MATCH_MAP.get(prediction.matchId);
  if (!match) return 0;

  const odds = getOdds(match, prediction.winnerId);

  if (prediction.winnerId === result.winnerId) {
    points += Math.round(10 * odds);

    const predictedScore = `${prediction.score.team1}-${prediction.score.team2}`;
    const actualScore = `${result.score.team1}-${result.score.team2}`;
    if (predictedScore === actualScore) {
      points = Math.round(points * 1.5);
    }
  }

  for (const mapPred of prediction.mapPredictions) {
    const mapResult = result.mapResults.find(r => r.mapNumber === mapPred.mapNumber);
    if (mapResult && mapPred.winnerId === mapResult.winnerId) {
      points += 5;
    }
  }

  return points;
}

export function calculateTournamentPoints(
  prediction: TournamentPrediction,
  result: TournamentResult,
): number {
  let points = 0;
  if (prediction.winnerId === result.winnerId) points += 150;
  if (prediction.mvpId === result.mvpId) points += 50;
  if (prediction.mostKillsId === result.mostKillsId) points += 50;
  if (prediction.bestKdaId === result.bestKdaId) points += 50;
  if (prediction.mostDamageId === result.mostDamageId) points += 50;
  return points;
}

export function buildLeaderboard(
  users: string[],
  matchPredictions: MatchPrediction[],
  matchResults: MatchResult[],
  tournamentPredictions: TournamentPrediction[],
  tournamentResult: TournamentResult | null,
): LeaderboardEntry[] {
  const resultMap = new Map(matchResults.map(r => [r.matchId, r]));

  return users.map(odName => {
    const userMatchPreds = matchPredictions.filter(p => p.odName === odName);
    const userTourneyPred = tournamentPredictions.find(p => p.odName === odName);

    let matchPoints = 0;
    let mapPoints = 0;
    let correctPredictions = 0;
    let totalPredictions = 0;

    for (const pred of userMatchPreds) {
      const result = resultMap.get(pred.matchId);
      if (!result) continue;

      totalPredictions++;
      const match = MATCH_MAP.get(pred.matchId);
      if (!match) continue;

      const odds = getOdds(match, pred.winnerId);

      if (pred.winnerId === result.winnerId) {
        correctPredictions++;
        let pts = Math.round(10 * odds);
        const predictedScore = `${pred.score.team1}-${pred.score.team2}`;
        const actualScore = `${result.score.team1}-${result.score.team2}`;
        if (predictedScore === actualScore) {
          pts = Math.round(pts * 1.5);
        }
        matchPoints += pts;
      }

      for (const mapPred of pred.mapPredictions) {
        const mapResult = result.mapResults.find(r => r.mapNumber === mapPred.mapNumber);
        if (mapResult && mapPred.winnerId === mapResult.winnerId) {
          mapPoints += 5;
        }
      }
    }

    let tournamentPoints = 0;
    if (userTourneyPred && tournamentResult) {
      tournamentPoints = calculateTournamentPoints(userTourneyPred, tournamentResult);
    }

    return {
      odName,
      totalPoints: matchPoints + mapPoints + tournamentPoints,
      matchPoints,
      mapPoints,
      tournamentPoints,
      correctPredictions,
      totalPredictions,
    };
  }).sort((a, b) => b.totalPoints - a.totalPoints);
}
