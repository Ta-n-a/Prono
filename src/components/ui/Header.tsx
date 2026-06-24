import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  odName: string | undefined;
  isAdmin: boolean;
  onLogout: () => void;
  onDeleteAccount?: () => void;
}

const NAV_ITEMS = [
  { path: '/bracket', label: 'Bracket' },
  { path: '/predictions', label: 'Pronos Tournoi' },
  { path: '/all-predictions', label: 'Pronos' },
  { path: '/leaderboard', label: 'Classement' },
];

export function Header({ odName, isAdmin, onLogout, onDeleteAccount }: HeaderProps) {
  const location = useLocation();

  return (
    <header className="bg-cdl-darker border-b border-cdl-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/bracket" className="flex items-center gap-2 no-underline">
            <span className="text-xl font-bold text-white tracking-tight">
              CDL <span className="text-cdl-accent">PRONOS</span>
            </span>
            <span className="text-xs text-cdl-muted hidden sm:inline">Major 4 Paris</span>
          </Link>

          {odName && (
            <div className="flex items-center gap-1 sm:gap-4">
              <nav className="flex gap-1">
                {NAV_ITEMS.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-2 sm:px-3 py-1.5 rounded text-xs sm:text-sm font-medium no-underline transition-colors ${
                      location.pathname === item.path
                        ? 'bg-cdl-accent/20 text-cdl-accent'
                        : 'text-cdl-muted hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                {isAdmin && (
                  <Link
                    to="/admin"
                    className={`px-2 sm:px-3 py-1.5 rounded text-xs sm:text-sm font-medium no-underline transition-colors ${
                      location.pathname === '/admin'
                        ? 'bg-cdl-red/20 text-cdl-red'
                        : 'text-cdl-muted hover:text-cdl-red'
                    }`}
                  >
                    Admin
                  </Link>
                )}
              </nav>

              <div className="flex items-center gap-2 ml-2 pl-2 border-l border-cdl-border">
                <span className="text-xs text-cdl-muted">{odName}</span>
                <button
                  onClick={onLogout}
                  className="text-xs text-cdl-muted hover:text-cdl-red transition-colors cursor-pointer bg-transparent border-none"
                >
                  Quitter
                </button>
                <button
                  onClick={() => {
                    if (confirm('Supprimer ton compte et tous tes pronos ?')) onDeleteAccount?.();
                  }}
                  className="text-xs text-cdl-muted hover:text-cdl-red transition-colors cursor-pointer bg-transparent border-none hidden sm:inline"
                >
                  Supprimer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
