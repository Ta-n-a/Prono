import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { tournamentsAPI } from '../api/client'

export default function TournamentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [tournament, setTournament] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) loadTournament()
  }, [id])

  const loadTournament = async () => {
    try {
      const response = await tournamentsAPI.getById(id!)
      setTournament(response.data)
    } catch (error) {
      console.error('Error loading tournament:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Chargement...</div>
  if (!tournament) return <div className="p-8 text-center">Tournoi non trouvé</div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold mb-4">{tournament.name}</h1>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div>
            <p className="text-sm text-gray-600">Format</p>
            <p className="text-lg font-semibold">{tournament.format === 'swiss' ? 'Swiss Round' : 'Bracket'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p className="text-lg font-semibold capitalize">{tournament.status}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Créé le</p>
            <p className="text-lg font-semibold">{new Date(tournament.created_at).toLocaleDateString('fr-FR')}</p>
          </div>
        </div>
        {tournament.description && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-600">{tournament.description}</p>
          </div>
        )}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">Contenu du tournoi à venir...</p>
        </div>
      </div>
    </div>
  )
}
