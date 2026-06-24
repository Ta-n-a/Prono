import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from './hooks/useUser';
import { useResults } from './hooks/useResults';
import { Header } from './components/ui/Header';
import { LoginPage } from './components/ui/LoginPage';
import { Bracket } from './components/bracket/Bracket';
import { MatchDetail } from './components/match/MatchDetail';
import { TournamentPredictions } from './components/predictions/TournamentPredictions';
import { Leaderboard } from './components/leaderboard/Leaderboard';
import { AdminPanel } from './components/admin/AdminPanel';
import { AllPredictions } from './components/predictions/AllPredictions';
import { MatchPrediction } from './lib/types';
import { getAllMatchPredictions } from './lib/firebase';

export default function App() {
  const { user, loading: userLoading, login, logout, deleteAccount } = useUser();
  const { matchResults, tournamentResult, saveMatch, saveTourney } = useResults();
  const [userPredictions, setUserPredictions] = useState<MatchPrediction[]>([]);

  useEffect(() => {
    if (user) {
      getAllMatchPredictions().then(all => {
        setUserPredictions(all.filter(p => p.odName === user.odName));
      });
    }
  }, [user]);

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-cdl-muted">Chargement...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={login} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header odName={user.odName} isAdmin={user.isAdmin} onLogout={logout} onDeleteAccount={() => deleteAccount(user.odName)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/bracket" replace />} />
          <Route
            path="/bracket"
            element={<Bracket results={matchResults} userPredictions={userPredictions} />}
          />
          <Route
            path="/match/:matchId"
            element={
              <MatchDetail
                odName={user.odName}
                results={matchResults}
                onPredictionSaved={() => {
                  getAllMatchPredictions().then(all => {
                    setUserPredictions(all.filter(p => p.odName === user.odName));
                  });
                }}
              />
            }
          />
          <Route
            path="/predictions"
            element={
              <TournamentPredictions
                odName={user.odName}
                tournamentResult={tournamentResult}
              />
            }
          />
          <Route
            path="/all-predictions"
            element={
              <AllPredictions
                currentUser={user.odName}
                matchResults={matchResults}
                tournamentResult={tournamentResult}
              />
            }
          />
          <Route
            path="/leaderboard"
            element={
              <Leaderboard
                matchResults={matchResults}
                tournamentResult={tournamentResult}
                currentUser={user.odName}
              />
            }
          />
          {user.isAdmin && (
            <Route
              path="/admin"
              element={
                <AdminPanel
                  matchResults={matchResults}
                  tournamentResult={tournamentResult}
                  onSaveMatch={saveMatch}
                  onSaveTournament={saveTourney}
                  onDeleteUser={deleteAccount}
                />
              }
            />
          )}
          <Route path="*" element={<Navigate to="/bracket" replace />} />
        </Routes>
      </main>
    </div>
  );
}
