<template>
  <v-container class="pa-0">
    <v-sheet class="gradient-background pa-4 pa-md-4 rounded-lg">
      <v-row justify="center">
        <v-col
          v-for="item in summaryItems"
          :key="item.title"
          class="d-flex justify-center"
          cols="12"
          sm="6"
        >
          <v-card class="pa-4 rounded-lg w-100" color="white" max-width="400">
            <v-card-title class="font-weight-normal text-subtitle-1 text-black pa-0">
              {{ item.title }}
            </v-card-title>
            <v-card-text class="font-weight-bold text-h4 text-black mt-2 pa-0">
              <p class="font-weight-bold text-h4 text-black">
                {{ item.value }}
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-sheet>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'

  const summaryItems = ref([
    { title: 'Penghuni Terdaftar', value: 45 },
    { title: 'Unit Kosong', value: 15 },
    { title: 'Tagihan Belum Lunas', value: 15 },
    { title: 'Keluhan Terbaru', value: 8 },
  ])
</script>

<style scoped>
.gradient-background {
  background: linear-gradient(to top right, white, teal, white);
}

.v-card {
  min-height: 120px;
}
</style>
