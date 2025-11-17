import { defineStore } from 'pinia'
import axios from 'axios'

export const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [],
    loading: false,
    error: null,
    sortKey: 'id',
    sortOrder: 'asc',
  }),
  actions: {
    async fetchPosts(query = '') {
      try {
        this.loading = true
        this.error = null
        const url = query
          ? `https://jsonplaceholder.typicode.com/posts?title_like=${query}`
          : `https://jsonplaceholder.typicode.com/posts`

        const { data } = await axios.get(url)
        this.posts = data
      } catch (err) {
        this.error = 'Service is temporarily unavailable.'
      } finally {
        this.loading = false
      }
    },
    sortBy(key) {
      this.sortKey = key
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
      const direction = this.sortOrder === 'asc' ? 1 : -1
      this.posts.sort((a, b) => (a[key] > b[key] ? direction : -direction))
    },
  },
})
