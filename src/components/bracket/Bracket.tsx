import { useMemo } from 'react';
import { MATCHES } from '../../data/bracket';
import { resolveAllTeams } from '../../data/resolveTeams';
import { MatchResult, MatchPrediction } from '../../lib/types';
import { MatchCard, CARD_W, CARD_H } from './MatchCard';

interface BracketProps {
  results: MatchResult[];
  userPredictions?: MatchPrediction[];
}

const COL = 300;
const PAIR_GAP = 12;
const GROUP_GAP = 40;

function center(y1: number, y2: number) {
  return (y1 + y2 + CARD_H) / 2 - CARD_H / 2;
}

const POS: Record<string, { x: number; y: number }> = {
  'wr1-1': { x: 0, y: 0 },
  'wr1-2': { x: 0, y: CARD_H + PAIR_GAP },
  'wr1-3': { x: 0, y: 2 * (CARD_H + PAIR_GAP) + GROUP_GAP },
  'wr1-4': { x: 0, y: 3 * (CARD_H + PAIR_GAP) + GROUP_GAP },
};
POS['wr2-1'] = { x: COL, y: center(POS['wr1-1'].y, POS['wr1-2'].y) };
POS['wr2-2'] = { x: COL, y: center(POS['wr1-3'].y, POS['wr1-4'].y) };
POS['wf-1'] = { x: 4 * COL, y: center(POS['wr2-1'].y, POS['wr2-2'].y) };

const LB_TOP = POS['wr1-4'].y + CARD_H + 60;

POS['er1-1'] = { x: 0, y: LB_TOP };
POS['er1-2'] = { x: 0, y: LB_TOP + CARD_H + PAIR_GAP };
POS['er1-3'] = { x: 0, y: LB_TOP + 2 * (CARD_H + PAIR_GAP) + GROUP_GAP };
POS['er1-4'] = { x: 0, y: LB_TOP + 3 * (CARD_H + PAIR_GAP) + GROUP_GAP };
POS['er2-1'] = { x: COL, y: center(POS['er1-1'].y, POS['er1-2'].y) };
POS['er2-2'] = { x: COL, y: center(POS['er1-3'].y, POS['er1-4'].y) };
POS['er3-1'] = { x: 2 * COL, y: POS['er2-1'].y };
POS['er3-2'] = { x: 2 * COL, y: POS['er2-2'].y };
POS['er4-1'] = { x: 3 * COL, y: center(POS['er3-1'].y, POS['er3-2'].y) };
POS['ef-1'] = { x: 4 * COL, y: POS['er4-1'].y };
POS['gf-1'] = { x: 5 * COL, y: center(POS['wf-1'].y, POS['ef-1'].y) };

const CONNECTORS: { from: string; to: string }[] = [
  { from: 'wr1-1', to: 'wr2-1' }, { from: 'wr1-2', to: 'wr2-1' },
  { from: 'wr1-3', to: 'wr2-2' }, { from: 'wr1-4', to: 'wr2-2' },
  { from: 'wr2-1', to: 'wf-1' }, { from: 'wr2-2', to: 'wf-1' },
  { from: 'er1-1', to: 'er2-1' }, { from: 'er1-2', to: 'er2-1' },
  { from: 'er1-3', to: 'er2-2' }, { from: 'er1-4', to: 'er2-2' },
  { from: 'er2-1', to: 'er3-1' }, { from: 'er2-2', to: 'er3-2' },
  { from: 'er3-1', to: 'er4-1' }, { from: 'er3-2', to: 'er4-1' },
  { from: 'er4-1', to: 'ef-1' },
  { from: 'wf-1', to: 'gf-1' }, { from: 'ef-1', to: 'gf-1' },
];

const TOTAL_W = POS['gf-1'].x + CARD_W + 20;
const TOTAL_H = POS['er1-4'].y + CARD_H + 20;

export function Bracket({ results, userPredictions = [] }: BracketProps) {
  const resultMap = useMemo(() => new Map(results.map(r => [r.matchId, r])), [results]);
  const predMap = useMemo(() => new Map(userPredictions.map(p => [p.matchId, p])), [userPredictions]);
  const resolvedTeams = useMemo(() => resolveAllTeams(results), [results]);

  return (
    <div className="w-full overflow-x-auto px-4 py-6">
      <div className="flex items-center gap-6 mb-6 sticky left-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cdl-accent" /> Upper Bracket
        </h2>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cdl-red" /> Lower Bracket
        </h2>
      </div>

      <div className="relative" style={{ width: TOTAL_W, height: TOTAL_H }}>
        <RoundLabel x={0} y={POS['wr1-1'].y - 20} color="accent">Winners Round 1</RoundLabel>
        <RoundLabel x={COL} y={POS['wr2-1'].y - 20} color="accent">Winners Round 2</RoundLabel>
        <RoundLabel x={4 * COL} y={POS['wf-1'].y - 20} color="accent">Winners Final</RoundLabel>
        <RoundLabel x={0} y={LB_TOP - 20} color="red">Lower Round 1</RoundLabel>
        <RoundLabel x={COL} y={POS['er2-1'].y - 20} color="red">Lower Round 2</RoundLabel>
        <RoundLabel x={2 * COL} y={POS['er3-1'].y - 20} color="red">Lower Round 3</RoundLabel>
        <RoundLabel x={3 * COL} y={POS['er4-1'].y - 20} color="red">Lower Round 4</RoundLabel>
        <RoundLabel x={4 * COL} y={POS['ef-1'].y - 20} color="red">Lower Final</RoundLabel>
        <RoundLabel x={5 * COL} y={POS['gf-1'].y - 20} color="gold">Grand Final</RoundLabel>

        <svg className="absolute inset-0 pointer-events-none" width={TOTAL_W} height={TOTAL_H}>
          {CONNECTORS.map(({ from, to }) => {
            const fp = POS[from];
            const tp = POS[to];
            if (!fp || !tp) return null;
            const fromX = fp.x + CARD_W;
            const fromY = fp.y + CARD_H / 2;
            const toX = tp.x;
            const toY = tp.y + CARD_H / 2;
            const midX = fromX + (toX - fromX) / 2;
            return (
              <path
                key={`${from}-${to}`}
                d={`M ${fromX} ${fromY} H ${midX} V ${toY} H ${toX}`}
                fill="none"
                stroke="#2a2a3e"
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {MATCHES.map(match => {
          const pos = POS[match.id];
          if (!pos) return null;
          const teams = resolvedTeams.get(match.id);
          return (
            <div key={match.id} className="absolute" style={{ left: pos.x, top: pos.y }}>
              <MatchCard
                match={match}
                result={resultMap.get(match.id)}
                prediction={predMap.get(match.id)}
                resolvedTeam1Id={teams?.team1}
                resolvedTeam2Id={teams?.team2}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RoundLabel({ x, y, color, children }: { x: number; y: number; color: string; children: string }) {
  const colorClass = color === 'accent' ? 'text-cdl-accent' : color === 'red' ? 'text-cdl-red' : 'text-cdl-gold';
  return (
    <div className={`absolute text-[10px] font-bold uppercase tracking-widest ${colorClass}`} style={{ left: x, top: y }}>
      {children}
    </div>
  );
}
