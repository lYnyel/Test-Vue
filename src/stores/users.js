import { defineStore } from 'pinia'
import axios from 'axios'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    viewedUsers: JSON.parse(localStorage.getItem('viewedUsers') || '[]'),
  }),
  actions: {
    async fetchUsers() {
      if (this.users.length) return
      const { data } = await axios.get('https://jsonplaceholder.typicode.com/users')
      this.users = data
    },
    markAsViewed(email) {
      if (!this.viewedUsers.includes(email)) {
        this.viewedUsers.push(email)
        localStorage.setItem('viewedUsers', JSON.stringify(this.viewedUsers))
      }
    },
    getUserByEmail(email) {
      return this.users.find((u) => u.email === email)
    },
  },
})
