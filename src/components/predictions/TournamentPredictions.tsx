import { useState, useEffect } from 'react';
import { TEAMS, ALL_PLAYERS } from '../../data/teams';
import { TournamentPrediction, TournamentResult } from '../../lib/types';
import { useTournamentPrediction } from '../../hooks/usePredictions';

interface TournamentPredictionsProps {
  odName: string;
  tournamentResult: TournamentResult | null;
}

export function TournamentPredictions({ odName, tournamentResult }: TournamentPredictionsProps) {
  const { prediction, save } = useTournamentPrediction(odName);

  const [winnerId, setWinnerId] = useState('');
  const [mvpId, setMvpId] = useState('');
  const [mostKillsId, setMostKillsId] = useState('');
  const [bestKdaId, setBestKdaId] = useState('');
  const [mostDamageId, setMostDamageId] = useState('');

  useEffect(() => {
    if (prediction) {
      setWinnerId(prediction.winnerId);
      setMvpId(prediction.mvpId);
      setMostKillsId(prediction.mostKillsId);
      setBestKdaId(prediction.bestKdaId);
      setMostDamageId(prediction.mostDamageId);
    }
  }, [prediction]);

  const handleSave = async () => {
    const pred: TournamentPrediction = {
      odName,
      winnerId,
      mvpId,
      mostKillsId,
      bestKdaId,
      mostDamageId,
      timestamp: Date.now(),
    };
    await save(pred);
  };

  const hasChanges = () => {
    if (!prediction) return winnerId !== '';
    return (
      prediction.winnerId !== winnerId ||
      prediction.mvpId !== mvpId ||
      prediction.mostKillsId !== mostKillsId ||
      prediction.bestKdaId !== bestKdaId ||
      prediction.mostDamageId !== mostDamageId
    );
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-white mb-6">Pronos Tournoi</h1>

      <div className="space-y-6">
        <PredictionSection
          title="Vainqueur du tournoi"
          subtitle="150 points"
          type="team"
          value={winnerId}
          onChange={setWinnerId}
          result={tournamentResult?.winnerId}
        />

        <PredictionSection
          title="MVP du tournoi"
          subtitle="50 points"
          type="player"
          value={mvpId}
          onChange={setMvpId}
          result={tournamentResult?.mvpId}
        />

        <PredictionSection
          title="Plus de kills"
          subtitle="50 points"
          type="player"
          value={mostKillsId}
          onChange={setMostKillsId}
          result={tournamentResult?.mostKillsId}
        />

        <PredictionSection
          title="Meilleur KDA"
          subtitle="50 points"
          type="player"
          value={bestKdaId}
          onChange={setBestKdaId}
          result={tournamentResult?.bestKdaId}
        />

        <PredictionSection
          title="Plus de degats"
          subtitle="50 points"
          type="player"
          value={mostDamageId}
          onChange={setMostDamageId}
          result={tournamentResult?.mostDamageId}
        />

        <button
          onClick={handleSave}
          disabled={!hasChanges() || !winnerId}
          className={`
            w-full py-3 rounded-lg font-bold text-sm transition-all cursor-pointer
            ${hasChanges() && winnerId
              ? 'bg-cdl-accent text-cdl-dark hover:bg-cdl-accent-dim'
              : 'bg-cdl-border text-cdl-muted cursor-not-allowed'}
          `}
        >
          {prediction ? 'Mettre a jour mes pronos' : 'Valider mes pronos'}
        </button>

        {prediction && !hasChanges() && (
          <p className="text-center text-xs text-cdl-accent">Pronos enregistres ✓</p>
        )}
      </div>
    </div>
  );
}

function PredictionSection({
  title,
  subtitle,
  type,
  value,
  onChange,
  result,
}: {
  title: string;
  subtitle: string;
  type: 'team' | 'player';
  value: string;
  onChange: (v: string) => void;
  result?: string;
}) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const items = type === 'team'
    ? TEAMS.map(t => ({ id: t.id, label: t.name, sub: `#${t.seed}`, color: t.color }))
    : ALL_PLAYERS.map(p => {
        const team = TEAMS.find(t => t.id === p.teamId);
        return { id: p.id, label: p.gamertag, sub: team?.abbreviation || '', color: team?.color || '#666' };
      });

  const filtered = search
    ? items.filter(i => i.label.toLowerCase().includes(search.toLowerCase()) || i.sub.toLowerCase().includes(search.toLowerCase()))
    : items;

  const selected = items.find(i => i.id === value);
  const isCorrect = result && value === result;
  const isWrong = result && value && value !== result;

  return (
    <div className="bg-cdl-card border border-cdl-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <span className="text-xs text-cdl-accent">{subtitle}</span>
        </div>
        {isCorrect && <span className="text-cdl-accent text-sm font-bold">✓ Correct!</span>}
        {isWrong && <span className="text-cdl-red text-sm font-bold">✗ Rate</span>}
      </div>

      {selected && !isOpen ? (
        <div
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 p-2 bg-cdl-accent/10 border border-cdl-accent rounded-lg cursor-pointer"
        >
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selected.color }} />
          <span className="font-semibold text-sm text-white">{selected.label}</span>
          <span className="text-xs text-cdl-muted">{selected.sub}</span>
          <span className="ml-auto text-xs text-cdl-muted">Modifier</span>
        </div>
      ) : (
        <div>
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setIsOpen(true); }}
            onFocus={() => setIsOpen(true)}
            placeholder={`Rechercher ${type === 'team' ? 'une equipe' : 'un joueur'}...`}
            className="w-full px-3 py-2 bg-cdl-dark border border-cdl-border rounded-lg text-sm text-white placeholder-cdl-muted focus:outline-none focus:border-cdl-accent mb-2"
          />
          {isOpen && (
            <div className="max-h-48 overflow-y-auto space-y-1">
              {filtered.map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    onChange(item.id);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`
                    flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors
                    ${value === item.id ? 'bg-cdl-accent/15' : 'hover:bg-cdl-dark'}
                  `}
                >
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-white">{item.label}</span>
                  <span className="text-xs text-cdl-muted">{item.sub}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
