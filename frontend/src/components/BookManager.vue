<template>
  <div>
    <p v-if="loading">Chargement...</p>
    <p v-if="error">{{ error }}</p>

    <ul>
      <li v-for="book in books" :key="book.id">{{ book.title }} — {{ book.author }}</li>
    </ul>
  </div>
</template>

<script>
import bookService from '../services/bookService.js'

export default {
  name: 'BookManager',
  data() {
    return {
      books: [],
      loading: false,
      error: null,
    }
  },
  mounted() {
    this.loadBooks()
  },
  methods: {
    loadBooks() {
      this.loading = true
      bookService.getAll().then((response) => {
          this.books = response.data
        })
        .catch((err) => {
          this.error = 'erreur lors du chargement des livres : ' + err
        })
        .finally(() => (this.loading = false))
    },
  },
}
</script>
<style scoped></style>
