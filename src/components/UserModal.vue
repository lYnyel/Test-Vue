<script setup>
const props = defineProps({ user: Object })
const emit = defineEmits(['close'])
</script>

<template>
  <div
    class="fixed inset-0 bg-black/40 flex items-center justify-center z-20"
    @click.self="emit('close')"
  >
    <div class="bg-white p-6 rounded-lg shadow-lg w-80">
      <h2 class="text-xl font-bold mb-3">{{ user.name }}</h2>
      <p><b>Login:</b>{{ user.username }}</p>
      <p><b>Email:</b> {{ user.email }}</p>
      <p><b>Phone:</b> {{ user.phone }}</p>
      <p><b>Company:</b> {{ user.company?.name }}</p>
      <p>
        <b>Address:</b> {{ user.address?.street }}, {{ user.address?.suite }},
        {{ user.address?.city }}
      </p>
      <a :href="'https://' + user.website" class="text-blue-500 hover:underline" target="_blank"
        >Сайт</a
      >

      <button
        class="mt-4 w-full bg-blue-300 text-white py-2 rounded-lg hover:bg-blue-400"
        @click="emit('close')"
      >
        Close
      </button>
    </div>
  </div>
</template>
