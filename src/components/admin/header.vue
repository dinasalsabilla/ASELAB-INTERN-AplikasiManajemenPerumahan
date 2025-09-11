<template>
  <v-app-bar :elevation="1">
    <!-- Pakai komponen SearchBar -->
    <SearchBar />

    <!-- Settings, Notifications, Profile -->
    <template #append>
      <v-btn icon="mdi-cog-outline" variant="plain" />
      <v-btn icon="mdi-bell-badge-outline" variant="plain" />
      <v-btn icon="mdi-account-circle-outline" variant="plain" />
    </template>
  </v-app-bar>
</template>

<script setup>
  import SearchBar from '@/components/search-bar.vue'
</script>
