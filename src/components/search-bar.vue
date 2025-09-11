<template>
  <v-text-field
    v-model="searchQuery"
    append-inner-icon="mdi-magnify"
    class="mx-4"
    density="compact"
    hide-details
    label="Search"
    :loading="loading"
    rounded="lg"
    single-line
    variant="outlined"
    @click:append-inner="onClick"
    @keydown.enter="onClick"
  />
</template>

<script setup>
  import { ref } from 'vue'
  import api from '@/api/axios.js'

  const loading = ref(false)
  const searchQuery = ref('')

  async function onClick () {
    if (!searchQuery.value) return

    loading.value = true

    try {
      // ganti '/search' dengan endpoint API yang sebenarnya
      const response = await api.get('/search', {
        params: { q: searchQuery.value },
      })
      console.log('Data berhasil diterima:', response.data)
    } catch (error) {
      console.error('Gagal melakukan pencarian:', error)
    } finally {
      loading.value = false
    }
  }
</script>
