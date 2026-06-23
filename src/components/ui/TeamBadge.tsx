import { Team } from '../../lib/types';

interface TeamBadgeProps {
  team: Team | null;
  size?: 'sm' | 'md' | 'lg';
  showSeed?: boolean;
  onClick?: () => void;
  selected?: boolean;
  dimmed?: boolean;
}

export function TeamBadge({ team, size = 'md', showSeed, onClick, selected, dimmed }: TeamBadgeProps) {
  if (!team) {
    return (
      <div className={`flex items-center gap-2 ${size === 'sm' ? 'py-1' : 'py-2'} px-3 rounded bg-cdl-card/50 border border-cdl-border/50`}>
        <div className="w-6 h-6 rounded bg-cdl-border/30" />
        <span className="text-cdl-muted text-sm italic">TBD</span>
      </div>
    );
  }

  const sizeClasses = {
    sm: 'py-1 px-2 text-xs',
    md: 'py-2 px-3 text-sm',
    lg: 'py-3 px-4 text-base',
  };

  const logoSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-9 h-9',
  };

  return (
    <div
      onClick={onClick}
      className={`
        flex items-center gap-2 rounded border transition-all
        ${sizeClasses[size]}
        ${onClick ? 'cursor-pointer hover:border-cdl-accent/50' : ''}
        ${selected
          ? 'bg-cdl-accent/15 border-cdl-accent text-white'
          : 'bg-cdl-card border-cdl-border text-cdl-text'}
        ${dimmed ? 'opacity-40' : ''}
      `}
    >
      {team.logo ? (
        <img
          src={team.logo}
          alt={team.abbreviation}
          className={`${logoSizes[size]} object-contain shrink-0`}
        />
      ) : (
        <div
          className="w-4 h-4 rounded-full shrink-0"
          style={{ backgroundColor: team.color }}
        />
      )}
      <span className="font-semibold truncate">{team.abbreviation}</span>
      {size !== 'sm' && (
        <span className="text-cdl-muted truncate hidden sm:inline">{team.city}</span>
      )}
      {showSeed && (
        <span className="text-cdl-muted text-xs ml-auto">#{team.seed}</span>
      )}
    </div>
  );
}
