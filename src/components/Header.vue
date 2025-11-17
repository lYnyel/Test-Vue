<script setup>
import { ref } from 'vue'
import { usePostsStore } from '../stores/posts'

const query = ref('')
const postsStore = usePostsStore()

const search = async () => {
  await postsStore.fetchPosts(query.value)
}
</script>

<template>
  <div class="flex items-center justify-between w-[600px] mb-4">
    <div class="flex gap-2">
      <input
        v-model="query"
        placeholder="Search by title..."
        class="border rounded-lg px-3 py-2 w-64 bg-blue-100 text-black"
      />
      <button
        @click="search"
        :disabled="postsStore.loading"
        class="px-4 py-2 bg-blue-300 text-white rounded-lg hover:bg-blue-400 disabled:opacity-50"
      >
        <span v-if="!postsStore.loading">Search</span>
        <span v-else>Loading...</span>
      </button>
    </div>

  </div>
</template>
