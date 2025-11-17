<script setup>
import { onMounted } from 'vue'
import Header from './components/Header.vue'
import PostsTable from './components/PostsTable.vue'
import { usePostsStore } from './stores/posts'
import { useUsersStore } from './stores/users'

const postsStore = usePostsStore()
const usersStore = useUsersStore()

onMounted(async () => {
  await Promise.all([postsStore.fetchPosts(), usersStore.fetchUsers()])
})
</script>

<template>
  <div
    class="min-h-screen flex flex-col items-center justify-start p-6 bg-lime-50"
  >
    <Header />
    <PostsTable />
  </div>
</template>

<style scoped>
</style>
