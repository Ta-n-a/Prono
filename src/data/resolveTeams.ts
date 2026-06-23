import { MatchResult } from '../lib/types';
import { MATCHES } from './bracket';

export function resolveAllTeams(
  results: MatchResult[],
): Map<string, { team1: string | null; team2: string | null }> {
  const resultMap = new Map(results.map(r => [r.matchId, r]));
  const resolved = new Map<string, { team1: string | null; team2: string | null }>();

  for (const match of MATCHES) {
    let t1 = match.team1Id;
    let t2 = match.team2Id;

    if (!t1 && match.sourceMatch1) {
      const sr = resultMap.get(match.sourceMatch1);
      if (sr) {
        if (match.sourceType1 === 'winner') {
          t1 = sr.winnerId;
        } else {
          const source = resolved.get(match.sourceMatch1);
          t1 = sr.winnerId === source?.team1 ? source?.team2 ?? null : source?.team1 ?? null;
        }
      }
    }

    if (!t2 && match.sourceMatch2) {
      const sr = resultMap.get(match.sourceMatch2);
      if (sr) {
        if (match.sourceType2 === 'winner') {
          t2 = sr.winnerId;
        } else {
          const source = resolved.get(match.sourceMatch2);
          t2 = sr.winnerId === source?.team1 ? source?.team2 ?? null : source?.team1 ?? null;
        }
      }
    }

    resolved.set(match.id, { team1: t1, team2: t2 });
  }

  return resolved;
}
