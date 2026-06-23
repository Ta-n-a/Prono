import { useState, useEffect, useCallback } from 'react';
import { MatchPrediction, TournamentPrediction } from '../lib/types';
import {
  saveMatchPrediction,
  getMatchPrediction,
  saveTournamentPrediction,
  getTournamentPrediction,
  getAllMatchPredictions,
  getAllTournamentPredictions,
} from '../lib/firebase';

export function useMatchPrediction(odName: string | undefined, matchId: string) {
  const [prediction, setPrediction] = useState<MatchPrediction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!odName) return;
    getMatchPrediction(odName, matchId).then(p => {
      setPrediction(p);
      setLoading(false);
    });
  }, [odName, matchId]);

  const save = useCallback(
    async (pred: MatchPrediction) => {
      await saveMatchPrediction(pred);
      setPrediction(pred);
    },
    [],
  );

  return { prediction, loading, save };
}

export function useTournamentPrediction(odName: string | undefined) {
  const [prediction, setPrediction] = useState<TournamentPrediction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!odName) return;
    getTournamentPrediction(odName).then(p => {
      setPrediction(p);
      setLoading(false);
    });
  }, [odName]);

  const save = useCallback(
    async (pred: TournamentPrediction) => {
      await saveTournamentPrediction(pred);
      setPrediction(pred);
    },
    [],
  );

  return { prediction, loading, save };
}

export function useAllPredictions() {
  const [matchPredictions, setMatchPredictions] = useState<MatchPrediction[]>([]);
  const [tournamentPredictions, setTournamentPredictions] = useState<TournamentPrediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllMatchPredictions(), getAllTournamentPredictions()]).then(
      ([mp, tp]) => {
        setMatchPredictions(mp);
        setTournamentPredictions(tp);
        setLoading(false);
      },
    );
  }, []);

  const refresh = useCallback(async () => {
    const [mp, tp] = await Promise.all([
      getAllMatchPredictions(),
      getAllTournamentPredictions(),
    ]);
    setMatchPredictions(mp);
    setTournamentPredictions(tp);
  }, []);

  return { matchPredictions, tournamentPredictions, loading, refresh };
}
