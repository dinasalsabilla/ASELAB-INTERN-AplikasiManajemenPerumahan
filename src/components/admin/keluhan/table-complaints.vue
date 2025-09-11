<template>
  <div>
    <v-data-table
      v-model:items-per-page="itemsPerPage"
      v-model:page="page"
      class="elevation-0"
      :headers="headers"
      item-value="id"
      :items="complaints"
    >
      <template #[`item.status`]="{ item }">
        <v-chip :color="getStatusColor(item.raw.status)" density="compact">
          {{ item.raw.status }}
        </v-chip>
      </template>
      <template #[`item.actions`]="{ item }">
        <v-btn size="small" variant="text" @click="viewDetails(item.raw)">
          Lihat Detail
        </v-btn>
      </template>
    </v-data-table>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { useComplaints } from '@/components/admin/keluhan/useComplaints.js'

  const {
    complaints,
    selectedComplaint,
    showDetailModal,
  } = useComplaints()

  const headers = [
    { title: 'Tanggal', key: 'date', align: 'start' },
    { title: 'Kategori', key: 'category' },
    { title: 'Nama Penghuni', key: 'residentName' },
    { title: 'Status', key: 'status' },
    { title: 'Aksi', key: 'actions', sortable: false },
  ]

  const page = ref(1)
  const itemsPerPage = ref(10)

  const getStatusColor = status => {
    switch (status.toLowerCase()) {
      case 'baru': {
        return 'blue'
      }
      case 'diproses': {
        return 'orange'
      }
      case 'selesai': {
        return 'green'
      }
      default: {
        return 'grey'
      }
    }
  }

  const viewDetails = item => {
    selectedComplaint.value = item
    showDetailModal.value = true
  }
</script>
