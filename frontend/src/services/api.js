import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // adapte à ton serveur
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API error:', error.response)
    return Promise.reject(error)
  },
)

export default api
