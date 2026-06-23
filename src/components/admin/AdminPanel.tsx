import { useState, useMemo } from 'react';
import { MATCHES, ROUND_LABELS } from '../../data/bracket';
import { resolveAllTeams } from '../../data/resolveTeams';
import { TEAMS, TEAM_MAP, ALL_PLAYERS } from '../../data/teams';
import { MatchResult, MapResult, TournamentResult } from '../../lib/types';

interface AdminPanelProps {
  matchResults: MatchResult[];
  tournamentResult: TournamentResult | null;
  onSaveMatch: (result: MatchResult) => Promise<void>;
  onSaveTournament: (result: TournamentResult) => Promise<void>;
}

export function AdminPanel({ matchResults, tournamentResult, onSaveMatch, onSaveTournament }: AdminPanelProps) {
  const [tab, setTab] = useState<'matches' | 'tournament'>('matches');

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
      <p className="text-sm text-cdl-muted mb-6">Saisie des resultats</p>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab('matches')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer border-none transition-colors ${
            tab === 'matches' ? 'bg-cdl-accent text-cdl-dark' : 'bg-cdl-card text-cdl-muted'
          }`}
        >
          Matchs
        </button>
        <button
          onClick={() => setTab('tournament')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer border-none transition-colors ${
            tab === 'tournament' ? 'bg-cdl-accent text-cdl-dark' : 'bg-cdl-card text-cdl-muted'
          }`}
        >
          Tournoi
        </button>
      </div>

      {tab === 'matches' ? (
        <MatchResults
          matchResults={matchResults}
          onSave={onSaveMatch}
        />
      ) : (
        <TournamentResults
          result={tournamentResult}
          onSave={onSaveTournament}
        />
      )}
    </div>
  );
}

function MatchResults({
  matchResults,
  onSave,
}: {
  matchResults: MatchResult[];
  onSave: (r: MatchResult) => Promise<void>;
}) {
  const resultMap = new Map(matchResults.map(r => [r.matchId, r]));
  const resolved = useMemo(() => resolveAllTeams(matchResults), [matchResults]);

  return (
    <div className="space-y-3">
      {MATCHES.map(match => {
        const existing = resultMap.get(match.id);
        const teams = resolved.get(match.id);
        return (
          <MatchResultEntry
            key={match.id}
            matchId={match.id}
            round={match.round}
            team1Id={teams?.team1 ?? null}
            team2Id={teams?.team2 ?? null}
            bestOf={match.bestOf}
            maps={match.maps}
            existing={existing}
            onSave={onSave}
          />
        );
      })}
    </div>
  );
}

function MatchResultEntry({
  matchId,
  round,
  team1Id,
  team2Id,
  bestOf,
  maps,
  existing,
  onSave,
}: {
  matchId: string;
  round: string;
  team1Id: string | null;
  team2Id: string | null;
  bestOf: 5 | 7;
  maps: { mapNumber: number; mode: string }[];
  existing?: MatchResult;
  onSave: (r: MatchResult) => Promise<void>;
}) {
  const team1 = team1Id ? TEAM_MAP.get(team1Id) : null;
  const team2 = team2Id ? TEAM_MAP.get(team2Id) : null;

  const [winnerId, setWinnerId] = useState(existing?.winnerId || '');
  const [scoreT1, setScoreT1] = useState(existing?.score.team1 ?? 0);
  const [scoreT2, setScoreT2] = useState(existing?.score.team2 ?? 0);
  const [mapResults, setMapResults] = useState<MapResult[]>(
    existing?.mapResults || maps.map(m => ({ mapNumber: m.mapNumber, winnerId: '' })),
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!winnerId) return;
    setSaving(true);
    await onSave({
      matchId,
      winnerId,
      score: { team1: scoreT1, team2: scoreT2 },
      mapResults: mapResults.filter(m => m.winnerId),
    });
    setSaving(false);
  };

  if (!team1 || !team2) {
    return (
      <div className="bg-cdl-card border border-cdl-border rounded-lg p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-cdl-muted">{ROUND_LABELS[round]}</span>
          <span className="text-xs text-cdl-muted italic">Equipes TBD</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-cdl-card border rounded-lg p-3 ${existing ? 'border-cdl-accent/30' : 'border-cdl-border'}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-cdl-muted">{ROUND_LABELS[round]}</span>
        {existing && <span className="text-[10px] text-cdl-accent">Saisi ✓</span>}
      </div>

      <div className="flex items-center gap-3 mb-2">
        <button
          onClick={() => setWinnerId(team1.id)}
          className={`flex-1 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors ${
            winnerId === team1.id
              ? 'bg-cdl-accent/15 border-cdl-accent text-cdl-accent'
              : 'bg-cdl-dark border-cdl-border text-cdl-muted'
          }`}
        >
          {team1.abbreviation}
        </button>
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={0}
            max={bestOf === 7 ? 4 : 3}
            value={scoreT1}
            onChange={e => setScoreT1(Number(e.target.value))}
            className="w-10 text-center py-1 bg-cdl-dark border border-cdl-border rounded text-white text-sm"
          />
          <span className="text-cdl-muted">-</span>
          <input
            type="number"
            min={0}
            max={bestOf === 7 ? 4 : 3}
            value={scoreT2}
            onChange={e => setScoreT2(Number(e.target.value))}
            className="w-10 text-center py-1 bg-cdl-dark border border-cdl-border rounded text-white text-sm"
          />
        </div>
        <button
          onClick={() => setWinnerId(team2.id)}
          className={`flex-1 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors ${
            winnerId === team2.id
              ? 'bg-cdl-accent/15 border-cdl-accent text-cdl-accent'
              : 'bg-cdl-dark border-cdl-border text-cdl-muted'
          }`}
        >
          {team2.abbreviation}
        </button>
      </div>

      {/* Map results */}
      <div className="flex gap-1 mb-2">
        {maps.map(map => {
          const mr = mapResults.find(r => r.mapNumber === map.mapNumber);
          return (
            <div key={map.mapNumber} className="flex-1 text-center">
              <div className="text-[9px] text-cdl-muted mb-1">{map.mode.slice(0, 2)}</div>
              <div className="flex gap-0.5">
                <button
                  onClick={() => setMapResults(prev =>
                    prev.map(r => r.mapNumber === map.mapNumber ? { ...r, winnerId: team1.id } : r)
                  )}
                  className={`flex-1 py-0.5 rounded text-[9px] font-bold cursor-pointer border-none transition-colors ${
                    mr?.winnerId === team1.id ? 'bg-cdl-accent text-cdl-dark' : 'bg-cdl-dark text-cdl-muted'
                  }`}
                >
                  {team1.abbreviation.slice(0, 2)}
                </button>
                <button
                  onClick={() => setMapResults(prev =>
                    prev.map(r => r.mapNumber === map.mapNumber ? { ...r, winnerId: team2.id } : r)
                  )}
                  className={`flex-1 py-0.5 rounded text-[9px] font-bold cursor-pointer border-none transition-colors ${
                    mr?.winnerId === team2.id ? 'bg-cdl-accent text-cdl-dark' : 'bg-cdl-dark text-cdl-muted'
                  }`}
                >
                  {team2.abbreviation.slice(0, 2)}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSave}
        disabled={!winnerId || saving}
        className="w-full py-1.5 bg-cdl-accent/80 text-cdl-dark text-xs font-bold rounded cursor-pointer border-none disabled:opacity-30 disabled:cursor-not-allowed"
      >
        {saving ? 'Sauvegarde...' : existing ? 'Modifier' : 'Sauvegarder'}
      </button>
    </div>
  );
}

function TournamentResults({
  result,
  onSave,
}: {
  result: TournamentResult | null;
  onSave: (r: TournamentResult) => Promise<void>;
}) {
  const [winnerId, setWinnerId] = useState(result?.winnerId || '');
  const [mvpId, setMvpId] = useState(result?.mvpId || '');
  const [mostKillsId, setMostKillsId] = useState(result?.mostKillsId || '');
  const [bestKdaId, setBestKdaId] = useState(result?.bestKdaId || '');
  const [mostDamageId, setMostDamageId] = useState(result?.mostDamageId || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave({ winnerId, mvpId, mostKillsId, bestKdaId, mostDamageId });
    setSaving(false);
  };

  return (
    <div className="space-y-4">
      <SelectField
        label="Vainqueur du tournoi"
        type="team"
        value={winnerId}
        onChange={setWinnerId}
      />
      <SelectField label="MVP" type="player" value={mvpId} onChange={setMvpId} />
      <SelectField label="Plus de kills" type="player" value={mostKillsId} onChange={setMostKillsId} />
      <SelectField label="Meilleur KDA" type="player" value={bestKdaId} onChange={setBestKdaId} />
      <SelectField label="Plus de degats" type="player" value={mostDamageId} onChange={setMostDamageId} />

      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full py-3 bg-cdl-accent text-cdl-dark font-bold rounded-lg cursor-pointer border-none disabled:opacity-50"
      >
        {saving ? 'Sauvegarde...' : 'Sauvegarder les resultats tournoi'}
      </button>
    </div>
  );
}

function SelectField({
  label,
  type,
  value,
  onChange,
}: {
  label: string;
  type: 'team' | 'player';
  value: string;
  onChange: (v: string) => void;
}) {
  const options = type === 'team'
    ? TEAMS.map(t => ({ value: t.id, label: `${t.abbreviation} — ${t.name}` }))
    : ALL_PLAYERS.map(p => {
        const team = TEAMS.find(t => t.id === p.teamId);
        return { value: p.id, label: `${p.gamertag} (${team?.abbreviation})` };
      });

  return (
    <div className="bg-cdl-card border border-cdl-border rounded-lg p-3">
      <label className="text-xs font-semibold text-cdl-muted uppercase block mb-2">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-cdl-dark border border-cdl-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cdl-accent"
      >
        <option value="">Selectionner...</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
