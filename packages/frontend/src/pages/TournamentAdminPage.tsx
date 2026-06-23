import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

interface Tournament {
  id: string
  name: string
  description: string
  format: 'swiss' | 'bracket'
  status: 'draft' | 'ongoing' | 'completed'
  created_by: string
  created_at: string
}

interface Participant {
  id: string
  name: string
  seed?: number
}

interface Team {
  id: string
  name: string
  color?: string
  logo_url?: string
  member_count: number
}

export default function TournamentAdminPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [participants, setParticipants] = useState<Participant[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  
  const [tab, setTab] = useState<'overview' | 'participants' | 'teams' | 'matches'>('overview')
  
  // Form states
  const [newParticipant, setNewParticipant] = useState('')
  const [newTeam, setNewTeam] = useState({ name: '', color: '#FF6B6B' })

  useEffect(() => {
    if (!id) return
    loadTournamentData()
  }, [id])

  const loadTournamentData = async () => {
    try {
      setLoading(true)
      
      // Load tournament
      const tournRes = await fetch(`http://localhost:5000/api/tournaments/${id}`)
      const tourn = await tournRes.json()
      setTournament(tourn)
      
      // Load participants
      const partRes = await fetch(`http://localhost:5000/api/participants/tournament/${id}`)
      const parts = await partRes.json()
      setParticipants(parts)
      
      // Load teams
      const teamsRes = await fetch(`http://localhost:5000/api/teams/tournament/${id}`)
      const teamsList = await teamsRes.json()
      setTeams(teamsList)
    } catch (error) {
      console.error('Error loading tournament:', error)
    } finally {
      setLoading(false)
    }
  }

  const addParticipant = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newParticipant.trim()) return

    try {
      const res = await fetch('http://localhost:5000/api/participants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tournament_id: id,
          name: newParticipant,
          seed: participants.length + 1,
        }),
      })
      
      if (res.ok) {
        setNewParticipant('')
        loadTournamentData()
      }
    } catch (error) {
      alert('Erreur: ' + error)
    }
  }

  const addTeam = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTeam.name.trim()) return

    try {
      const res = await fetch('http://localhost:5000/api/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tournament_id: id,
          ...newTeam,
        }),
      })
      
      if (res.ok) {
        setNewTeam({ name: '', color: '#FF6B6B' })
        loadTournamentData()
      }
    } catch (error) {
      alert('Erreur: ' + error)
    }
  }

  const shareLink = `${window.location.origin}/tournaments/${id}/results`

  if (loading) return <div className="p-8">Chargement...</div>
  if (!tournament) return <div className="p-8">Tournoi non trouvé</div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">{tournament.name}</h1>
            <p className="text-gray-600 mb-4">{tournament.description}</p>
            <div className="flex gap-4 text-sm">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                {tournament.format === 'swiss' ? 'Swiss Round' : 'Bracket'}
              </span>
              <span className={`px-3 py-1 rounded-full ${
                tournament.status === 'draft' ? 'bg-gray-100 text-gray-700' :
                tournament.status === 'ongoing' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {tournament.status === 'draft' ? 'Brouillon' : 
                 tournament.status === 'ongoing' ? 'En cours' : 'Terminé'}
              </span>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => {
                navigator.clipboard.writeText(shareLink)
                alert('Lien copié!')
              }}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-2"
            >
              📋 Copier le lien de partage
            </button>
            <p className="text-xs text-gray-500 break-all">{shareLink}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b">
          {(['overview', 'participants', 'teams', 'matches'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-3 font-medium transition ${
                tab === t
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t === 'overview' && '📊 Aperçu'}
              {t === 'participants' && '👥 Participants'}
              {t === 'teams' && '🏆 Équipes'}
              {t === 'matches' && '⚔️ Matchs'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded">
                  <div className="text-3xl font-bold">{participants.length}</div>
                  <div className="text-sm text-gray-600">Participants</div>
                </div>
                <div className="bg-purple-50 p-4 rounded">
                  <div className="text-3xl font-bold">{teams.length}</div>
                  <div className="text-sm text-gray-600">Équipes</div>
                </div>
                <div className="bg-green-50 p-4 rounded">
                  <div className="text-3xl font-bold">0</div>
                  <div className="text-sm text-gray-600">Matchs terminés</div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-6">
                <p className="text-sm text-yellow-700">
                  💡 <strong>Prochaines étapes:</strong>
                  <br/>
                  1. Ajouter les participants
                  <br/>
                  2. Créer les équipes (optionnel)
                  <br/>
                  3. Générer les matchs
                  <br/>
                  4. Partager le lien avec les parieurs
                </p>
              </div>
            </div>
          )}

          {/* PARTICIPANTS TAB */}
          {tab === 'participants' && (
            <div className="space-y-6">
              <form onSubmit={addParticipant} className="bg-gray-50 p-4 rounded">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newParticipant}
                    onChange={e => setNewParticipant(e.target.value)}
                    placeholder="Nom du participant..."
                    className="flex-1 px-3 py-2 border rounded"
                  />
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Ajouter
                  </button>
                </div>
              </form>

              <div className="space-y-2">
                {participants.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucun participant pour le moment</p>
                ) : (
                  participants.map((p, idx) => (
                    <div key={p.id} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
                      <div>
                        <span className="text-sm font-semibold text-gray-500 mr-3">#{idx + 1}</span>
                        <span className="font-medium">{p.name}</span>
                      </div>
                      <button
                        onClick={() => {
                          fetch(`http://localhost:5000/api/participants/${p.id}`, { method: 'DELETE' })
                          loadTournamentData()
                        }}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Supprimer
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TEAMS TAB */}
          {tab === 'teams' && (
            <div className="space-y-6">
              <form onSubmit={addTeam} className="bg-gray-50 p-4 rounded space-y-3">
                <input
                  type="text"
                  value={newTeam.name}
                  onChange={e => setNewTeam({ ...newTeam, name: e.target.value })}
                  placeholder="Nom de l'équipe..."
                  className="w-full px-3 py-2 border rounded"
                />
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={newTeam.color}
                    onChange={e => setNewTeam({ ...newTeam, color: e.target.value })}
                    className="w-16 h-10 border rounded cursor-pointer"
                  />
                  <button type="submit" className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                    Créer l'équipe
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-2 gap-4">
                {teams.length === 0 ? (
                  <p className="text-gray-500 col-span-2 text-center py-8">Aucune équipe pour le moment</p>
                ) : (
                  teams.map(team => (
                    <div
                      key={team.id}
                      className="border rounded-lg p-4 hover:shadow-md transition"
                      style={{ borderLeftColor: team.color, borderLeftWidth: 4 }}
                    >
                      <h3 className="font-semibold text-lg mb-2">{team.name}</h3>
                      <p className="text-sm text-gray-600">{team.member_count} membre(s)</p>
                      <button
                        onClick={() => {
                          fetch(`http://localhost:5000/api/teams/${team.id}`, { method: 'DELETE' })
                          loadTournamentData()
                        }}
                        className="mt-3 text-red-600 hover:text-red-700 text-sm"
                      >
                        Supprimer
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* MATCHES TAB */}
          {tab === 'matches' && (
            <div className="text-center py-8">
              <p className="text-gray-500">Les matchs seront générés automatiquement selon le format</p>
              <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Générer les matchs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
