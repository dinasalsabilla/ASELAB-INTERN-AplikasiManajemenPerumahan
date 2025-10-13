<template>
  <v-card class="border" elevation="0">
    <v-table style="table-layout: fixed; width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background-color: white;">
          <th class="text-center font-weight-bold pa-4" style="border: 1px solid #e0e0e0;" :width="hideNamaPenghuni ? '20%' : '15%'">Tanggal</th>
          <th class="text-center font-weight-bold pa-4" style="border: 1px solid #e0e0e0;" :width="hideNamaPenghuni ? '40%' : '22.5%'">Judul</th>
          <th v-if="!hideNamaPenghuni" class="text-center font-weight-bold pa-4" style="border: 1px solid #e0e0e0;" width="22.5%">Nama Penghuni</th>
          <th class="text-center font-weight-bold pa-4" style="border: 1px solid #e0e0e0;" :width="hideNamaPenghuni ? '20%' : '15%'">Status</th>
          <th class="text-center font-weight-bold pa-4" style="border: 1px solid #e0e0e0;" :width="hideNamaPenghuni ? '20%' : '15%'">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td class="text-center pa-8" :colspan="hideNamaPenghuni ? 4 : 5" style="border: 1px solid #e0e0e0;">
            <v-progress-circular color="primary" indeterminate />
          </td>
        </tr>
        <tr v-else-if="items.length === 0">
          <td class="text-center pa-8 text-grey" :colspan="hideNamaPenghuni ? 4 : 5" style="border: 1px solid #e0e0e0;">
            Tidak ada data keluhan
          </td>
        </tr>
        <tr
          v-for="item in items"
          v-else
          :key="item.id"
          class="hover-row"
        >
          <td class="pa-4" style="border: 1px solid #e0e0e0;">{{ formatDate(item.tanggal) }}</td>
          <td class="pa-4" style="border: 1px solid #e0e0e0;">{{ item.judul }}</td>
          <td v-if="!hideNamaPenghuni" class="pa-4" style="border: 1px solid #e0e0e0;">{{ item.nama }}</td>
          <td class="pa-4" style="border: 1px solid #e0e0e0;">
            <Status :status="item.status" />
          </td>
          <td class="pa-4 text-center" style="border: 1px solid #e0e0e0;">
            <v-btn
              color="primary"
              size="small"
              variant="text"
              @click="$emit('view-detail', item)"
            >
              Lihat Detail
            </v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

<script setup>
  import Status from '@/components/status.vue'

  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    hideNamaPenghuni: {
      type: Boolean,
      default: false,
    },
  })

  defineEmits(['view-detail'])

  const formatDate = dateString => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }
</script>

<style scoped>
.v-table-container {
  overflow-x: auto;
}

.hover-row:hover {
  background-color: #f8f9fa;
}

.border {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

@media (max-width: 959px) {
  .v-table {
    font-size: 0.875rem;
    min-width: 600px;
  }
}
</style>
