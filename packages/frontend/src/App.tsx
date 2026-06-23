import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import TournamentPage from './pages/TournamentPage'
import TournamentDetailPage from './pages/TournamentDetailPage'
import TournamentAdminPage from './pages/TournamentAdminPage'
import TournamentResultsPage from './pages/TournamentResultsPage'
import BracketPage from './pages/BracketPage'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tournaments" element={<TournamentPage />} />
          <Route path="/tournaments/:id" element={<TournamentDetailPage />} />
          <Route path="/tournaments/:id/admin" element={<TournamentAdminPage />} />
          <Route path="/tournaments/:id/results" element={<TournamentResultsPage />} />
          <Route path="/tournaments/:id/bracket" element={<BracketPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
