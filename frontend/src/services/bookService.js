import api from './api'

export default {
  getAll() {
    return api.get('/books')
  },

  getById(id) {
    return api.get(`/books/${id}`)
  },

  create(book) {
    return api.post('/books', book)
  },

  update(id, book) {
    return api.put(`/books/${id}`, book)
  },

  deleteById(id) {
    return api.delete(`/books/${id}`)
  },
}
