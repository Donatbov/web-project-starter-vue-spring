import { defineStore } from 'pinia'
import bookService from "../services/bookService.js";

export const useBooksStore = defineStore('books', {
    state: () => ({
        books: [],
        loading: false,
        error: null
    }),

    actions: {
        loadBooks() {
            this.loading = true
            bookService.getAll().then((response) => {
                this.books = response.data
            })
                .catch((err) => {
                    this.error = 'erreur lors du chargement des livres : ' + err
                })
                .finally(() => (this.loading = false))
        }
    }
})

export default useBooksStore