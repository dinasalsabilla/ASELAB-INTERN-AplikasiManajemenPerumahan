<template>
  <v-app>
    <Sidebar />
    <Header />
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
  import Sidebar from '@/components/developer/sidebar.vue'
  import Header from '@/components/header.vue'
</script>
