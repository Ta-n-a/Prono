import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
})

export const tournamentsAPI = {
  getAll: () => api.get('/tournaments'),
  getById: (id: string) => api.get(`/tournaments/${id}`),
  create: (data: any) => api.post('/tournaments', data),
  update: (id: string, data: any) => api.put(`/tournaments/${id}`, data),
  delete: (id: string) => api.delete(`/tournaments/${id}`),
}

export const predictionsAPI = {
  create: (data: any) => api.post('/predictions', data),
  getForMatch: (matchId: string) => api.get(`/predictions/match/${matchId}`),
  getUserTournamentPredictions: (userId: string, tournamentId: string) =>
    api.get(`/predictions/user/${userId}/tournament/${tournamentId}`),
  delete: (id: string) => api.delete(`/predictions/${id}`),
}

export const usersAPI = {
  create: (data: any) => api.post('/users', data),
  getById: (id: string) => api.get(`/users/${id}`),
  getScore: (userId: string, tournamentId: string) =>
    api.get(`/users/${userId}/tournament/${tournamentId}/score`),
}

export default api
