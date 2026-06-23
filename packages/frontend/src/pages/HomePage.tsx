import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const [tournaments, setTournaments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    format: 'bracket' as 'swiss' | 'bracket',
  })

  useEffect(() => {
    loadTournaments()
  }, [])

  const loadTournaments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tournaments')
      const data = await response.json()
      setTournaments(data)
    } catch (error) {
      console.error('Error loading tournaments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTournament = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Pour le moment, utiliser un user ID de test
      const userId = localStorage.getItem('userId') || 'test-user-' + Date.now()
      localStorage.setItem('userId', userId)

      const response = await fetch('http://localhost:5000/api/tournaments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          created_by: userId,
        }),
      })

      if (response.ok) {
        const newTournament = await response.json()
        setFormData({ name: '', description: '', format: 'bracket' })
        setShowCreateForm(false)
        loadTournaments()
        // Rediriger vers la page d'administration
        window.location.href = `/tournaments/${newTournament.id}/admin`
      }
    } catch (error) {
      alert('Erreur: ' + error)
    }
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">⚔️ Prono</h1>
          <p className="text-xl mb-8 opacity-90">
            Créez des tournois, faites des pronostics, remportez des points!
          </p>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
          >
            🚀 Créer un tournoi
          </button>
        </div>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <div className="bg-white shadow-md py-8">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Créer une nouvelle compétition</h2>
            <form onSubmit={handleCreateTournament} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom du tournoi
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="ex: Street Fighter 6 Championship"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez votre tournoi..."
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Format
                </label>
                <select
                  value={formData.format}
                  onChange={e => setFormData({ ...formData, format: e.target.value as 'swiss' | 'bracket' })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="bracket">Bracket (Double Élimination)</option>
                  <option value="swiss">Swiss Round</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Créer le tournoi
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-xl font-semibold mb-2">Créer un tournoi</h3>
            <p className="text-gray-600">
              Configurez facilement votre tournoi en quelques clics
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Faire des pronostics</h3>
            <p className="text-gray-600">
              Prédisez les résultats et gagnez des points
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-xl font-semibold mb-2">Voir les résultats</h3>
            <p className="text-gray-600">
              Partagez les résultats en direct avec un lien
            </p>
          </div>
        </div>

        {/* Tournaments List */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Tournois récents</h2>
          
          {loading ? (
            <div className="text-center py-12">Chargement...</div>
          ) : tournaments.length === 0 ? (
            <div className="bg-gray-100 rounded-lg p-12 text-center">
              <p className="text-gray-600 mb-4">Aucun tournoi créé pour le moment</p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Créer le premier tournoi
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {tournaments.map(tournament => (
                <div
                  key={tournament.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{tournament.name}</h3>
                      <p className="text-gray-600 mb-3">{tournament.description}</p>
                      <div className="flex gap-3">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium">
                          {tournament.format === 'swiss' ? '🔄 Swiss Round' : '📊 Bracket'}
                        </span>
                        <span className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                          tournament.status === 'draft' ? 'bg-gray-100 text-gray-700' :
                          tournament.status === 'ongoing' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {tournament.status === 'draft' ? '📝 Brouillon' : 
                           tournament.status === 'ongoing' ? '🔴 En cours' : '✅ Terminé'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/tournaments/${tournament.id}/admin`}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-center"
                      >
                        ⚙️ Gérer
                      </Link>
                      <Link
                        to={`/tournaments/${tournament.id}/results`}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-center"
                      >
                        👁️ Voir les résultats
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
