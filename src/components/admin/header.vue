<template>
  <v-app-bar :elevation="1">

    <!-- Search Bar -->
    <v-text-field
      v-model="searchQuery"
      append-inner-icon="mdi-magnify"
      class="mx-4"
      density="compact"
      hide-details
      label="Search"
      :loading="loading"
      single-line
      variant="outlined"
      @click:append-inner="onClick"
      @keydown.enter="onClick"
    />

    <!-- Settings, Notifications, Profile -->
    <template #append>
      <!-- Settings -->
      <v-btn icon="mdi-cog-outline" variant="plain" />

      <!-- Notifications -->
      <v-btn icon="mdi-bell-badge-outline" variant="plain" />

      <!-- Profile -->
      <v-btn icon="mdi-account-circle-outline" variant="plain" />
    </template>
  </v-app-bar>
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
        params: {
          q: searchQuery.value, // mengirim query sebagai ?q=nilaipencarian
        },
      })
      console.log('Data berhasil diterima:', response.data)
    } catch (error) {
      console.error('Gagal melakukan pencarian:', error)
    } finally {
      loading.value = false
    }
  }
</script>
