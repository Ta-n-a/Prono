import { useState, FormEvent } from 'react';

interface LoginPageProps {
  onLogin: (odName: string, adminCode?: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim(), adminCode || undefined);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">
            CDL <span className="text-cdl-accent">PRONOS</span>
          </h1>
          <p className="text-cdl-muted text-lg">Major 4 — Paris 2026</p>
          <p className="text-cdl-muted text-sm mt-1">26-28 Juin | Paris La Defense Arena</p>
        </div>

        <div className="bg-cdl-card border border-cdl-border rounded-xl p-6">
          <h2 className="text-white text-lg font-semibold mb-4 text-center">
            Entre ton pseudo pour jouer
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ton pseudo..."
              autoFocus
              className="w-full px-4 py-3 bg-cdl-dark border border-cdl-border rounded-lg text-white placeholder-cdl-muted focus:outline-none focus:border-cdl-accent transition-colors text-center text-lg"
            />

            {showAdmin && (
              <input
                type="password"
                value={adminCode}
                onChange={e => setAdminCode(e.target.value)}
                placeholder="Code admin..."
                className="w-full px-4 py-3 bg-cdl-dark border border-cdl-border rounded-lg text-white placeholder-cdl-muted focus:outline-none focus:border-cdl-red transition-colors text-center text-sm"
              />
            )}

            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full py-3 bg-cdl-accent text-cdl-dark font-bold rounded-lg hover:bg-cdl-accent-dim transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              C'est parti
            </button>
          </form>

          {!showAdmin && (
            <button
              onClick={() => setShowAdmin(true)}
              className="w-full mt-3 text-xs text-cdl-muted hover:text-cdl-red transition-colors cursor-pointer bg-transparent border-none"
            >
              Connexion admin
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 text-center">
          <div className="bg-cdl-card/50 border border-cdl-border/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-white">12</div>
            <div className="text-xs text-cdl-muted">equipes</div>
          </div>
          <div className="bg-cdl-card/50 border border-cdl-border/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-white">18</div>
            <div className="text-xs text-cdl-muted">matchs</div>
          </div>
          <div className="bg-cdl-card/50 border border-cdl-border/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-cdl-gold">$365K</div>
            <div className="text-xs text-cdl-muted">prize pool</div>
          </div>
        </div>
      </div>
    </div>
  );
}
