<template>
  <v-container class="px-6 py-8" fluid>
    <FeatureTitle title="Laporan Kejadian" />

    <v-row class="mt-6 mb-6" dense>
      <v-col cols="12" md="">
        <v-card class="pa-4" rounded="lg" variant="outlined">
          <div class="d-flex align-center">
            <v-avatar class="mr-4" color="orange-darken-1" size="56">
              <v-icon color="white" size="32">mdi-alert-outline</v-icon>
            </v-avatar>
            <div>
              <div class="text-body-2 text-medium-emphasis">Laporan kejadian aktif</div>
              <div class="text-h5 font-weight-bold">{{ summary.aktif }}</div>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4" rounded="lg" variant="outlined">
          <div class="d-flex align-center">
            <v-avatar class="mr-4" color="blue-darken-1" size="56">
              <v-icon color="white" size="32">mdi-file-document-alert-outline</v-icon>
            </v-avatar>
            <div>
              <div class="text-body-2 text-medium-emphasis">Total laporan bulan ini</div>
              <div class="text-h5 font-weight-bold">{{ summary.bulanan }}</div>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4" rounded="lg" variant="outlined">
          <div class="d-flex align-center">
            <v-avatar class="mr-4" color="teal-darken-1" size="56">
              <v-icon color="white" size="32">mdi-bullhorn-outline</v-icon>
            </v-avatar>
            <div>
              <div class="text-body-2 text-medium-emphasis">Pengumuman Terakhir Dari Anda</div>
              <div class="text-subtitle-1 font-weight-medium">Laporan waspada</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <div class="d-flex align-center justify-space-between mb-4">
      <v-tabs v-model="tab" class="seg-tabs rounded-lg" density="comfortable" hide-slider>
        <v-tab :class="['seg-tab', { 'seg-tab--active': tab === 'darurat' }]" value="darurat">
          Laporan Darurat
        </v-tab>

        <v-tab :class="['seg-tab', { 'seg-tab--active': tab === 'riwayat' }]" value="riwayat">
          Riwayat Laporan
        </v-tab>
      </v-tabs>
    </div>

    <v-card v-if="tab === 'darurat'" rounded="lg" variant="outlined">
      <v-data-table
        class="seg-table"
        density="comfortable"
        :headers="headers"
        hide-default-footer
        item-key="id"
        :items="items"
      >
        <template #[`item.prioritas`]="{ value }">
          <v-chip
            class="text-capitalize"
            :color="priorityColor(value)"
            rounded="lg"
            size="small"
            variant="tonal"
          >
            {{ value }}
          </v-chip>
        </template>

        <template #[`item.status`]="{ value }">
          <v-chip
            class="text-capitalize"
            :color="statusColor(value)"
            rounded="lg"
            size="small"
            variant="tonal"
          >
            {{ value }}
          </v-chip>
        </template>

        <template #[`item.aksi`]>
          <v-btn icon variant="text"><v-icon>mdi-eye-outline</v-icon></v-btn>
        </template>
      </v-data-table>
    </v-card>

    <v-card v-else-if="tab === 'riwayat'" rounded="lg" variant="outlined">
      <v-data-table
        class="seg-table"
        density="comfortable"
        :headers="headers"
        hide-default-footer
        item-key="id"
        :items="itemsRiwayat"
      >
        <template #[`item.prioritas`]="{ value }">
          <v-chip
            class="text-capitalize"
            :color="priorityColor(value)"
            rounded="lg"
            size="small"
            variant="tonal"
          >
            {{ value }}
          </v-chip>
        </template>

        <template #[`item.status`]="{ value }">
          <v-chip
            class="text-capitalize"
            :color="statusColor(value)"
            rounded="lg"
            size="small"
            variant="tonal"
          >
            {{ value }}
          </v-chip>
        </template>

        <template #[`item.aksi`]>
          <v-btn icon variant="text"><v-icon>mdi-eye-outline</v-icon></v-btn>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import FeatureTitle from '@/components/feature-title.vue'

  const tab = ref('darurat')

  const summary = ref({ aktif: 2, bulanan: 12 })

  const headers = [
    { title: 'Tanggal', key: 'tanggal' },
    { title: 'Pelapor', key: 'pelapor' },
    { title: 'Lokasi', key: 'lokasi' },
    { title: 'Jenis Kejadian', key: 'jenis' },
    { title: 'Prioritas', key: 'prioritas' },
    { title: 'Status', key: 'status' },
    { title: 'Aksi', key: 'aksi', sortable: false },
  ]

  const items = [
    { id: 1, tanggal: '11/11/2022', pelapor: 'Jane', lokasi: 'Blok B-12', jenis: 'Keributan', prioritas: 'Tinggi', status: 'Baru' },
    { id: 2, tanggal: '22/10/2022', pelapor: 'Satpam Adi', lokasi: 'Gerbang Utama', jenis: 'Tamu Mencurigakan', prioritas: 'Sedang', status: 'Diproses' },
    { id: 3, tanggal: '22/05/2022', pelapor: 'C-30', lokasi: 'Unit A-11', jenis: 'Gangguan Keamanan Lain', prioritas: 'Rendah', status: 'Selesai' },
  ]

  const itemsRiwayat = computed(() =>
    items.map(r => ({ ...r, status: 'Selesai' })),
  )

  function priorityColor (val) {
    if (val === 'Tinggi') return 'error'
    if (val === 'Sedang') return 'warning'
    return 'success'
  }

  function statusColor (val) {
    return val === 'Selesai' ? 'success' : 'secondary'
  }
</script>

<style scoped>
.seg-tabs .v-tab {
  text-transform: none;
  font-weight: 600;
  min-height: 40px;
  border-radius: 8px;
}
.seg-tab--active { background-color: teal; color: white; }
.seg-tab:not(.seg-tab--active) { background: lightgray; color: white; }

.seg-table :deep(.v-data-table__thead th) {
  background-color: #00796B !important;
  color: #fff !important;
  font-weight: 700;
}
.seg-table :deep(.v-data-table__thead th:first-child) { border-top-left-radius: 12px; }
.seg-table :deep(.v-data-table__thead th:last-child)  { border-top-right-radius: 12px; }
</style>

<route lang="yaml">
meta:
  layout: security
</route>
