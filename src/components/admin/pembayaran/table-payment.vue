<template>
  <v-card rounded="lg" variant="outlined">
    <v-table class="rounded-lg" density="comfortable">
      <thead>
        <tr>
          <th class="text-left">No. Tagihan</th>
          <th class="text-left">Nama Penghuni</th>
          <th class="text-left">Jatuh Tempo</th>
          <th class="text-left">Jumlah</th>
          <th class="text-left">Status</th>
          <th class="text-left">Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="i in items" :key="i.id">
          <td>{{ i.number }}</td>
          <td>{{ i.residentName }}</td>
          <td>{{ formatDate(i.dueDate) }}</td>
          <td>{{ formatCurrency(i.amount) }}</td>
          <td>
            <v-chip
              :color="chipColor(i.status)"
              size="small"
              :variant="chipVariant(i.status)"
            >
              {{ i.status }}
            </v-chip>
          </td>
          <td>
            <v-btn icon variant="text" @click="$emit('view', i)">
              <v-icon icon="mdi-eye-outline" />
            </v-btn>
          </td>
        </tr>

        <tr v-if="!items?.length">
          <td class="text-center text-medium-emphasis py-10" colspan="6">
            Tidak ada tagihan.
          </td>
        </tr>
      </tbody>
    </v-table>

    <div class="d-flex align-center justify-end pa-4">
      <v-pagination
        v-model="localPage"
        density="comfortable"
        :length="pageCount"
        rounded="circle"
      />
    </div>
  </v-card>
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    items: { type: Array, default: () => [] },
    page: { type: Number, default: 1 },
    itemsPerPage: { type: Number, default: 10 },
    pageCount: { type: Number, default: 1 },
  })
  const emit = defineEmits(['update:page', 'view'])

  const localPage = computed({
    get: () => props.page,
    set: v => emit('update:page', v),
  })

  function formatDate (iso) {
    const d = new Date(iso)
    const dd = d.getDate().toString().padStart(2, '0')
    const mm = (d.getMonth() + 1).toString().padStart(2, '0')
    const yyyy = d.getFullYear()
    return `${dd}/${mm}/${yyyy}`
  }
  function formatCurrency (n) {
    try {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)
    } catch {
      return `Rp${(n || 0).toLocaleString('id-ID')}`
    }
  }
  function chipColor (s) {
    if (s === 'Dibayar') return 'success'
    if (s === 'Terlambat') return 'error'
    return undefined
  }
  function chipVariant (s) {
    return s === 'Menunggu' ? 'tonal' : 'flat'
  }
</script>
