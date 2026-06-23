import { useState, useEffect, useCallback } from 'react';
import { MatchResult, TournamentResult } from '../lib/types';
import {
  getAllMatchResults,
  getTournamentResult,
  saveMatchResult,
  saveTournamentResult,
} from '../lib/firebase';

export function useResults() {
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [tournamentResult, setTournamentResult] = useState<TournamentResult | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [mr, tr] = await Promise.all([getAllMatchResults(), getTournamentResult()]);
    setMatchResults(mr);
    setTournamentResult(tr);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const saveMatch = useCallback(async (result: MatchResult) => {
    await saveMatchResult(result);
    setMatchResults(prev => {
      const filtered = prev.filter(r => r.matchId !== result.matchId);
      return [...filtered, result];
    });
  }, []);

  const saveTourney = useCallback(async (result: TournamentResult) => {
    await saveTournamentResult(result);
    setTournamentResult(result);
  }, []);

  return { matchResults, tournamentResult, loading, saveMatch, saveTourney, refresh: load };
}
