import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

interface Tournament {
  id: string
  name: string
  description: string
  format: 'swiss' | 'bracket'
  status: string
}

interface Match {
  id: string
  round: number
  match_number: number
  participant_1_name?: string
  participant_2_name?: string
  winner_name?: string
  status: string
}

interface Ranking {
  username: string
  total_points: number
  correct_predictions: number
  total_predictions: number
}

export default function TournamentResultsPage() {
  const { id } = useParams<{ id: string }>()
  
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [matches, setMatches] = useState<Match[]>([])
  const [rankings, setRankings] = useState<Ranking[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'matches' | 'rankings'>('matches')

  useEffect(() => {
    if (!id) return
    loadData()
    // Refresh every 10 seconds for live updates
    const interval = setInterval(loadData, 10000)
    return () => clearInterval(interval)
  }, [id])

  const loadData = async () => {
    try {
      // Load tournament
      const tournRes = await fetch(`http://localhost:5000/api/tournaments/${id}`)
      const tourn = await tournRes.json()
      setTournament(tourn)
      
      // Load matches
      const matchesRes = await fetch(`http://localhost:5000/api/matches/tournament/${id}`)
      const matchesData = await matchesRes.json()
      setMatches(matchesData)
      
      // Load rankings (mock - à implémenter côté backend)
      // Pour maintenant, juste un placeholder
      setRankings([])
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Chargement...</div>
  if (!tournament) return <div className="p-8 text-center">Tournoi non trouvé</div>

  const completedMatches = matches.filter(m => m.status === 'completed').length
  const totalMatches = matches.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-2">{tournament.name}</h1>
          <p className="text-gray-600 mb-4">{tournament.description}</p>
          
          <div className="flex items-center gap-6">
            <div>
              <span className="text-2xl font-bold text-blue-600">{completedMatches}</span>
              <p className="text-sm text-gray-600">/ {totalMatches} matchs joués</p>
            </div>
            <div className="h-12 w-0.5 bg-gray-300"></div>
            <div>
              <span className="px-4 py-2 rounded-full text-sm font-semibold" style={{
                backgroundColor: tournament.status === 'completed' ? '#dcfce7' :
                                tournament.status === 'ongoing' ? '#fef3c7' : '#f3f4f6',
                color: tournament.status === 'completed' ? '#166534' :
                       tournament.status === 'ongoing' ? '#92400e' : '#374151'
              }}>
                {tournament.status === 'draft' ? '📝 Brouillon' :
                 tournament.status === 'ongoing' ? '🔴 En cours' : '✅ Terminé'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            {(['matches', 'rankings'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-4 font-medium transition ${
                  tab === t
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t === 'matches' ? '⚔️ Matchs' : '🏆 Classement'}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* MATCHES TAB */}
            {tab === 'matches' && (
              <div className="space-y-6">
                {matches.length === 0 ? (
                  <p className="text-center text-gray-500 py-12">Aucun match pour le moment</p>
                ) : (
                  matches.reduce((groups, match) => {
                    const roundKey = `round_${match.round}`
                    if (!groups[roundKey]) groups[roundKey] = []
                    groups[roundKey].push(match)
                    return groups
                  }, {} as Record<string, Match[]>)
                    ? Object.entries(
                        matches.reduce((groups, match) => {
                          const roundKey = `round_${match.round}`
                          if (!groups[roundKey]) groups[roundKey] = []
                          groups[roundKey].push(match)
                          return groups
                        }, {} as Record<string, Match[]>)
                      ).map(([roundKey, roundMatches]) => (
                        <div key={roundKey}>
                          <h3 className="text-lg font-bold mb-3 text-gray-900">
                            Round {roundKey.replace('round_', '')}
                          </h3>
                          <div className="space-y-3">
                            {roundMatches.map(match => (
                              <div
                                key={match.id}
                                className={`border-2 rounded-lg p-4 transition ${
                                  match.status === 'completed' ? 'border-green-300 bg-green-50' :
                                  match.status === 'ongoing' ? 'border-yellow-300 bg-yellow-50' :
                                  'border-gray-300 bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  {/* P1 */}
                                  <div className={`flex-1 ${match.winner_name === match.participant_1_name ? 'font-bold text-green-600' : ''}`}>
                                    <div className="text-lg">{match.participant_1_name || 'TBD'}</div>
                                    {match.winner_name === match.participant_1_name && (
                                      <div className="text-xs text-green-600">✓ Gagnant</div>
                                    )}
                                  </div>

                                  {/* VS */}
                                  <div className="text-center text-gray-400 font-bold px-4">VS</div>

                                  {/* P2 */}
                                  <div className={`flex-1 text-right ${match.winner_name === match.participant_2_name ? 'font-bold text-green-600' : ''}`}>
                                    <div className="text-lg">{match.participant_2_name || 'TBD'}</div>
                                    {match.winner_name === match.participant_2_name && (
                                      <div className="text-xs text-green-600">✓ Gagnant</div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    : []
                )}
              </div>
            )}

            {/* RANKINGS TAB */}
            {tab === 'rankings' && (
              <div className="space-y-4">
                {rankings.length === 0 ? (
                  <p className="text-center text-gray-500 py-12">Aucun classement pour le moment</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Rang</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Parieur</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">Points</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">Correctes</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rankings.map((rank, idx) => (
                          <tr key={idx} className="border-b hover:bg-gray-50 transition">
                            <td className="px-4 py-3 font-bold text-lg">
                              {idx === 0 && '🥇'} {idx === 1 && '🥈'} {idx === 2 && '🥉'} {idx + 1}
                            </td>
                            <td className="px-4 py-3 font-medium">{rank.username}</td>
                            <td className="px-4 py-3 text-center text-2xl font-bold text-blue-600">
                              {rank.total_points}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="inline-flex items-center justify-center w-8 h-8 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                                {rank.correct_predictions}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center text-gray-600">
                              {rank.total_predictions}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Live Info */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <p className="text-sm text-blue-700">
            ℹ️ Cette page se met à jour automatiquement toutes les 10 secondes
          </p>
        </div>
      </div>
    </div>
  )
}
