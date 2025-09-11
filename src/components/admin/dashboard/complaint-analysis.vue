<template>
  <v-card class="rounded-lg" :elevation="2">
    <v-card-title class="font-weight-bold">Keluhan</v-card-title>
    <v-card-text>
      <div v-for="item in complaints" :key="item.status" class="mb-3">
        <div class="d-flex justify-space-between text-caption">
          <span>{{ item.status }}</span>
          <span>{{ item.percentage }}%</span>
        </div>
        <v-progress-linear :color="item.color" height="8" :model-value="item.percentage" rounded />
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
  const complaints = [
    { status: 'BARU', percentage: 16, color: 'grey' },
    { status: 'DIPROSES', percentage: 16, color: 'grey' },
    { status: 'SELESAI', percentage: 78, color: 'grey' },
  ]
</script>
