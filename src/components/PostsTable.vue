<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePostsStore } from '../stores/posts'
import { useUsersStore } from '../stores/users'
import UserModal from './UserModal.vue'
import EditPostModal from './EditPostModal.vue'
const postsStore = usePostsStore()
const usersStore = useUsersStore()

const showModal = ref(false)
const selectedUser = ref(null)

const showEditModal = ref(false)
const editingPost = ref(null)

const visibleCount = ref(30)
const visiblePosts = computed(() => postsStore.posts.slice(0, visibleCount.value))

function savePost(updatedPost) {
  const index = postsStore.posts.findIndex((p) => p.id === updatedPost.id)
  if (index !== -1) {
    postsStore.posts[index] = updatedPost
  }
}

function openEdit(post) {
  editingPost.value = post
  showEditModal.value = true
}

function deletePost(id) {
  if (confirm('u sure?')) {
    postsStore.posts = postsStore.posts.filter((p) => p.id !== id)
  }
}

function copyEmail(email) {
  if (!email) return
  navigator.clipboard.writeText(email)
  alert(`Email copied: ${email}`)
}

function loadMore() {
  if (visibleCount.value < postsStore.posts.length) {
    visibleCount.value += 30
  }
}

function handleScroll(e) {
  const bottom = e.target.scrollTop + e.target.clientHeight >= e.target.scrollHeight - 10
  if (bottom) loadMore()
}

function openUser(email) {
  const user = usersStore.getUserByEmail(email)
  if (user) {
    selectedUser.value = user
    showModal.value = true
    usersStore.markAsViewed(email)
  }
}
</script>

<template>
  <div
    class="max-w-[600px] max-h-[600px] overflow-y-auto bg-blue-100 rounded-xl shadow-lg"
    @scroll="handleScroll"
  >
    <table class="w-full text-sm">
      <thead class="sticky top-0 bg-blue-300 z-10">
        <tr>
          <th @click="postsStore.sortBy('id')" class="p-2 cursor-pointer">ID</th>
          <th @click="postsStore.sortBy('title')" class="p-2 cursor-pointer">Title</th>
          <th class="p-2">Author</th>
          <th class="p-2">Content</th>
          <th class="p-2">Actions</th>
        </tr>
      </thead>

      <tbody v-auto-animate>
        <tr v-for="p in visiblePosts" :key="p.id" class="border-b hover:bg-blue-300">
          <td class="p-2">{{ p.id }}</td>
          <td class="p-2 truncate" :title="p.title">{{ p.title }}</td>
          <td
            class="p-2 text-blue-600 cursor-pointer"
            :class="{
              'text-purple-400': usersStore.viewedUsers.includes(
                usersStore.getUserByEmail(p.userId)?.email,
              ),
            }"
            @click="openUser(usersStore.users.find((u) => u.id === p.userId)?.email)"
          >
            {{ usersStore.users.find((u) => u.id === p.userId)?.email }}
          </td>
          <td class="p-2 truncate" :title="p.body">{{ p.body }}</td>
          <td class="p-2 flex gap-2">
            <button
              @click="openEdit(p)"
              class="px-2 py-1 bg-blue-400 text-white rounded hover:bg-blue-500"
            >
              Edit
            </button>
            <button
              @click="deletePost(p.id)"
              class="px-2 py-1 bg-blue-400 text-white rounded hover:bg-blue-500"
            >
              Delete
            </button>
            <button
              @click="copyEmail(usersStore.users.find((u) => u.id === p.userId)?.email)"
              class="px-2 py-1 bg-blue-400 text-white rounded hover:bg-blue-500"
            >
              Copy email
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <UserModal v-if="showModal" :user="selectedUser" @close="showModal = false" />
  <EditPostModal
    v-if="showEditModal"
    :post="editingPost"
    @close="showEditModal = false"
    @save="savePost"
  />
</template>
