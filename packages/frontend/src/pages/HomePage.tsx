import { useState, useEffect } from 'react'
import { tournamentsAPI } from '../api/client'

export default function HomePage() {
  const [tournaments, setTournaments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTournaments()
  }, [])

  const loadTournaments = async () => {
    try {
      const response = await tournamentsAPI.getAll()
      setTournaments(response.data)
    } catch (error) {
      console.error('Error loading tournaments:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Bienvenue sur Prono</h1>
        <p className="text-xl text-gray-600">Créez et gérez facilement vos pronostics sur les compétitions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Pronostics faciles</h3>
          <p className="text-gray-600">Prédisez les résultats en quelques clics</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">🏆</div>
          <h3 className="text-lg font-semibold mb-2">Formats variés</h3>
          <p className="text-gray-600">Swiss round, bracket avec upper/lower</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="text-lg font-semibold mb-2">Points customisés</h3>
          <p className="text-gray-600">Ajustez le scoring pour chaque événement</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center">Chargement...</div>
      ) : tournaments.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold">Tournois récents</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {tournaments.slice(0, 5).map((tournament) => (
              <div key={tournament.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{tournament.name}</h3>
                    <p className="text-sm text-gray-600">
                      Format: {tournament.format === 'swiss' ? 'Swiss' : 'Bracket'} • Status: {tournament.status}
                    </p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Voir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500">Aucun tournoi créé pour le moment</div>
      )}
    </div>
  )
}
