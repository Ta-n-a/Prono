import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { tournamentsAPI, predictionsAPI } from '../api/client'

interface Match {
  id: string
  round: number
  match_number: number
  participant_1_id?: string
  participant_1_name?: string
  participant_2_id?: string
  participant_2_name?: string
  winner_id?: string
  winner_name?: string
  status: 'pending' | 'ongoing' | 'completed'
  bracket_type?: string
}

export default function BracketPage() {
  const { id: tournamentId } = useParams<{ id: string }>()
  const [matches, setMatches] = useState<Match[]>([])
  const [predictions, setPredictions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [userId] = useState(localStorage.getItem('userId') || '')

  useEffect(() => {
    if (!tournamentId) return
    loadTournamentData()
  }, [tournamentId])

  const loadTournamentData = async () => {
    try {
      setLoading(true)
      // Charger les matchs
      const matchesRes = await fetch(`http://localhost:5000/api/matches/tournament/${tournamentId}`)
      const matchesData = await matchesRes.json()
      setMatches(matchesData)

      // Charger les pronostics de l'utilisateur
      if (userId) {
        const predsRes = await fetch(
          `http://localhost:5000/api/predictions/user/${userId}/tournament/${tournamentId}`
        )
        const predsData = await predsRes.json()
        setPredictions(predsData)
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePredict = async (matchId: string, participantId: string) => {
    if (!userId) {
      alert('Veuillez vous connecter d\'abord')
      return
    }

    try {
      await fetch('http://localhost:5000/api/predictions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          match_id: matchId,
          predicted_winner_id: participantId,
        }),
      })
      
      alert('Pronostic enregistré!')
      loadTournamentData()
    } catch (error) {
      alert('Erreur: ' + error)
    }
  }

  if (loading) return <div className="p-8">Chargement...</div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Bracket du tournoi</h1>

      <div className="space-y-6">
        {matches.map((match) => (
          <div key={match.id} className="bg-white rounded-lg shadow-md p-4">
            <div className="text-sm text-gray-500 mb-2">
              Round {match.round} - Match {match.match_number}
            </div>

            <div className="space-y-2">
              {/* Participant 1 */}
              <button
                onClick={() => handlePredict(match.id, match.participant_1_id!)}
                className={`w-full p-3 text-left rounded border-2 transition ${
                  match.winner_id === match.participant_1_id
                    ? 'bg-green-100 border-green-500'
                    : 'border-gray-300 hover:border-blue-500'
                }`}
                disabled={match.status === 'completed'}
              >
                <div className="font-semibold">{match.participant_1_name || 'TBD'}</div>
                {match.winner_id === match.participant_1_id && <div className="text-xs text-green-600">✓ Gagnant</div>}
              </button>

              {/* VS */}
              <div className="text-center text-gray-400 font-semibold">VS</div>

              {/* Participant 2 */}
              <button
                onClick={() => handlePredict(match.id, match.participant_2_id!)}
                className={`w-full p-3 text-left rounded border-2 transition ${
                  match.winner_id === match.participant_2_id
                    ? 'bg-green-100 border-green-500'
                    : 'border-gray-300 hover:border-blue-500'
                }`}
                disabled={match.status === 'completed'}
              >
                <div className="font-semibold">{match.participant_2_name || 'TBD'}</div>
                {match.winner_id === match.participant_2_id && <div className="text-xs text-green-600">✓ Gagnant</div>}
              </button>
            </div>

            {match.status === 'completed' && (
              <div className="mt-3 p-2 bg-yellow-50 rounded text-sm text-gray-600">
                Match terminé
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
