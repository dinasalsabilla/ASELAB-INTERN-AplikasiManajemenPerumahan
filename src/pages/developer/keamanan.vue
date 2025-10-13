<template>
  <v-container fluid>
    <FeatureTitle title="Keamanan" />
    <v-row class="ma-1">
      <v-col
        v-for="(item, index) in reports"
        :key="index"
        cols="12"
        md="4"
        sm="12"
      >
        <CardSecurity
          :date="item.date"
          :description="item.description"
          :title="item.title"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'
  import CardSecurity from '@/components/admin/keamanan/card-security.vue'
  import FeatureTitle from '@/components/feature-title.vue'

  const reports = ref([
    {
      title: 'Kendaraan Mencurigakan',
      date: '20/08/2025',
      description: 'Terdapat mobil hitam tidak dikenal yang sudah parkir selama 3 jam lebih tanpa ada penumpang yang turun.',
    },
    {
      title: 'Akses Pintu Belakang',
      date: '19/08/2025',
      description: 'Pintu gerbang belakang ditemukan tidak terkunci setelah jam kerja. Tidak ada laporan kerusakan.',
    },
    {
      title: 'Orang Tidak Dikenal',
      date: '18/08/2025',
      description: 'Seorang pria dengan topi dan jaket hitam terlihat mondar-mandir di area parkir selama 20 menit.',
    },
  ])
</script>

<route lang="yaml">
meta:
  layout: developer
</route>
