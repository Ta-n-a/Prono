import { MatchResult } from './types';
import { MATCHES } from '../data/bracket';

const API_BASE = 'https://api.citoapi.com/api/v1/cod';
const API_KEY = import.meta.env.VITE_CITO_API_KEY;

const SHORT_NAME_TO_ID: Record<string, string> = {
  'RYD': 'ryd',
  'MIN': 'min',
  'TX': 'otx',
  'OTX': 'otx',
  'BOS': 'bos',
  'M8': 'par',
  'PAR': 'par',
  'FV': 'faze',
  'FAZE': 'faze',
  'LAT': 'lat',
  'CAR': 'car',
  'MIA': 'mia',
  'TOR': 'tor',
  'VAN': 'van',
  'C9': 'c9',
};

const SLUG_TO_ID: Record<string, string> = {
  'riyadh-falcons': 'ryd',
  'g2-minnesota': 'min',
  'optic-texas': 'otx',
  'paris-gentle-mates': 'par',
  'gentle-mates': 'par',
  'faze-vegas': 'faze',
  'boston-breach': 'bos',
  'los-angeles-thieves': 'lat',
  'carolina-royal-ravens': 'car',
  'miami-heretics': 'mia',
  'toronto-koi': 'tor',
  'vancouver-surge': 'van',
  'cloud9-new-york': 'c9',
};

interface ApiMatch {
  matchId: string;
  round: string;
  status: string;
  teams: {
    team1: { shortName: string; slug: string; score: number };
    team2: { shortName: string; slug: string; score: number };
  };
  winnerSlug: string | null;
}

function resolveTeamId(shortName: string, slug: string): string | null {
  return SHORT_NAME_TO_ID[shortName] || SLUG_TO_ID[slug] || null;
}

function findOurMatch(apiMatch: ApiMatch): string | null {
  const t1 = resolveTeamId(apiMatch.teams.team1.shortName, apiMatch.teams.team1.slug);
  const t2 = resolveTeamId(apiMatch.teams.team2.shortName, apiMatch.teams.team2.slug);
  if (!t1 || !t2) return null;

  for (const m of MATCHES) {
    const mt1 = m.team1Id;
    const mt2 = m.team2Id;
    if ((mt1 === t1 && mt2 === t2) || (mt1 === t2 && mt2 === t1)) {
      return m.id;
    }
  }
  return null;
}

export async function fetchCompletedResults(): Promise<{
  results: MatchResult[];
  fetched: number;
  errors: string[];
}> {
  if (!API_KEY) {
    return { results: [], fetched: 0, errors: ['Cle API Cito non configuree'] };
  }

  const errors: string[] = [];
  const results: MatchResult[] = [];

  try {
    const scheduleRes = await fetch(`${API_BASE}/cdl/schedule`, {
      headers: { 'x-api-key': API_KEY },
    });
    const scheduleData = await scheduleRes.json();

    const recentRes = await fetch(`${API_BASE}/matches/recent?limit=20`, {
      headers: { 'x-api-key': API_KEY },
    });
    const recentData = await recentRes.json();

    const allMatches: ApiMatch[] = [
      ...(scheduleData.data || []),
      ...(recentData.data || []),
    ];

    const cdlMatches = allMatches.filter(
      (m: any) => m.tournament?.name?.includes('CDL Major 4') || m.tournament?.bpEventId === 109,
    );

    for (const apiMatch of cdlMatches) {
      if (apiMatch.status !== 'completed') continue;

      const t1Id = resolveTeamId(apiMatch.teams.team1.shortName, apiMatch.teams.team1.slug);
      const t2Id = resolveTeamId(apiMatch.teams.team2.shortName, apiMatch.teams.team2.slug);
      const winnerId = apiMatch.winnerSlug ? SLUG_TO_ID[apiMatch.winnerSlug] : null;

      if (!t1Id || !t2Id || !winnerId) {
        errors.push(`Equipe non reconnue: ${apiMatch.teams.team1.shortName} vs ${apiMatch.teams.team2.shortName}`);
        continue;
      }

      const ourMatchId = findOurMatch(apiMatch);
      if (!ourMatchId) {
        errors.push(`Match non trouve: ${apiMatch.teams.team1.shortName} vs ${apiMatch.teams.team2.shortName} (${apiMatch.round})`);
        continue;
      }

      const ourMatch = MATCHES.find(m => m.id === ourMatchId);
      if (!ourMatch) continue;

      const isT1First = ourMatch.team1Id === t1Id;
      results.push({
        matchId: ourMatchId,
        winnerId,
        score: {
          team1: isT1First ? apiMatch.teams.team1.score : apiMatch.teams.team2.score,
          team2: isT1First ? apiMatch.teams.team2.score : apiMatch.teams.team1.score,
        },
        mapResults: [],
      });
    }
  } catch (e: any) {
    errors.push(`Erreur API: ${e.message}`);
  }

  return { results, fetched: results.length, errors };
}
