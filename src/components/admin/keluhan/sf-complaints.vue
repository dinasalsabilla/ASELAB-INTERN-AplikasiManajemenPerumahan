<template>
  <v-row align="center">
    <v-col cols="12" md="6">
      <v-text-field
        v-model="searchQuery"
        clearable
        density="compact"
        hide-details
        label="Cari"
        prepend-inner-icon="mdi-magnify"
        rounded="xl"
        variant="outlined"
      />
    </v-col>
    <v-col class="d-flex justify-end" cols="12" md="6">
      <v-select
        v-model="filterStatus"
        class="ml-md-4"
        density="compact"
        hide-details
        :items="statusOptions"
        label="Semua Keluhan"
        rounded="xl"
        style="max-width: 200px;"
        variant="outlined"
      />
    </v-col>
  </v-row>
</template>

<script setup>
  import { ref } from 'vue'

  const searchQuery = ref('')
  const filterStatus = ref('Semua Keluhan')
  const statusOptions = ['Semua Keluhan', 'Baru', 'Diproses', 'Selesai']
</script>
