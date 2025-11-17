<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  post: Object,
})
const emit = defineEmits(['close', 'save'])

const title = ref('')
const body = ref('')

watch(
  () => props.post,
  (newPost) => {
    if (newPost) {
      title.value = newPost.title
      body.value = newPost.body
    }
  },
  { immediate: true },
)

function save() {
  emit('save', { ...props.post, title: title.value, body: body.value })
  emit('close')
}
</script>

<template>
  <div
    class="fixed inset-0 bg-black/40 flex items-center justify-center z-20"
    @click.self="emit('close')"
  >
    <div class="bg-white p-6 rounded-lg shadow-lg w-96">
      <h2 class="text-xl font-bold mb-4">Edit the post</h2>

      <label class="block mb-2 font-semibold">Title:</label>
      <input v-model="title" class="w-full border rounded px-3 py-2 mb-4" />

      <label class="block mb-2 font-semibold">Content:</label>
      <textarea v-model="body" class="w-full border rounded px-3 py-2 mb-4" rows="4"></textarea>

      <div class="flex justify-end gap-2">
        <button
          @click="emit('close')"
          class="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button @click="save" class="px-4 py-2 bg-blue-400 text-white rounded hover:bg-blue-500">
          Save
        </button>
      </div>
    </div>
  </div>
</template>
