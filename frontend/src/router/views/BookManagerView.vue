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
import useBooksStore from '../../stores/books.store.js'

export default {
  name: 'BookManagerView',
  computed: {
    booksStore() {
      return useBooksStore()
    },
    books() {
      return this.booksStore.books
    },
    loading() {
      return this.booksStore.loading
    },
    error() {
      return this.booksStore.error
    },
  },
  mounted() {
    this.booksStore.loadBooks()
  },
}
</script>
<style scoped></style>
