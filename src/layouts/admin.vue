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
  import Header from '@/components/admin/header.vue'
  import Sidebar from '@/components/admin/sidebar.vue'
</script>
