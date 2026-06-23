import { Link } from 'react-router-dom';
import { Match, MatchResult, Team } from '../../lib/types';
import { TEAM_MAP } from '../../data/teams';

interface MatchCardProps {
  match: Match;
  result?: MatchResult;
  resolvedTeam1Id?: string | null;
  resolvedTeam2Id?: string | null;
}

export const CARD_W = 220;
export const CARD_H = 88;

export function MatchCard({ match, result, resolvedTeam1Id, resolvedTeam2Id }: MatchCardProps) {
  const t1Id = resolvedTeam1Id ?? match.team1Id;
  const t2Id = resolvedTeam2Id ?? match.team2Id;
  const team1 = t1Id ? TEAM_MAP.get(t1Id) : undefined;
  const team2 = t2Id ? TEAM_MAP.get(t2Id) : undefined;

  const time = new Date(match.scheduledTime);
  const timeStr = time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const dayStr = time.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' });

  return (
    <Link to={`/match/${match.id}`} className="no-underline block" style={{ width: CARD_W }}>
      <div className="bg-cdl-card border border-cdl-border rounded overflow-hidden hover:border-cdl-accent/40 transition-all">
        <div className="flex items-center justify-between px-2 py-0.5 bg-cdl-darker">
          <span className="text-[9px] font-bold text-cdl-muted uppercase tracking-wider">{match.round}</span>
          <span className="text-[9px] text-cdl-muted">{dayStr} {timeStr}</span>
          <span className="text-[9px] text-cdl-muted uppercase">Score</span>
        </div>
        <TeamRow team={team1} score={result?.score.team1} isWinner={result ? result.winnerId === t1Id : undefined} />
        <div className="border-t border-cdl-border/30" />
        <TeamRow team={team2} score={result?.score.team2} isWinner={result ? result.winnerId === t2Id : undefined} />
      </div>
    </Link>
  );
}

function TeamRow({ team, score, isWinner }: { team: Team | undefined; score?: number; isWinner?: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-2 py-1 ${isWinner === true ? 'bg-cdl-accent/10' : ''} ${isWinner === false ? 'opacity-40' : ''}`}>
      {team ? (
        <>
          {team.logo ? (
            <img src={team.logo} alt="" className="w-6 h-6 object-contain shrink-0" />
          ) : (
            <div className="w-6 h-6 rounded-full shrink-0" style={{ backgroundColor: team.color }} />
          )}
          <div className="flex-1 min-w-0 leading-tight">
            <div className="text-[8px] text-cdl-muted uppercase tracking-wider">{team.city}</div>
            <div className={`text-xs font-black uppercase truncate ${isWinner ? 'text-white' : 'text-cdl-text'}`}>
              {team.displayName}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="w-6 h-6 rounded bg-cdl-border/20 shrink-0" />
          <div className="flex-1 min-w-0 leading-tight">
            <div className="text-[8px] text-cdl-muted">&nbsp;</div>
            <div className="text-xs text-cdl-muted font-bold">TBD</div>
          </div>
        </>
      )}
      <span className={`text-sm font-bold shrink-0 w-4 text-right ${isWinner ? 'text-cdl-accent' : 'text-cdl-muted'}`}>
        {score !== undefined ? score : '-'}
      </span>
    </div>
  );
}
