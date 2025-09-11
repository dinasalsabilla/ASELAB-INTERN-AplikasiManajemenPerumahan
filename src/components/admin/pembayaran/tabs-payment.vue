<template>
  <v-card rounded="lg" variant="outlined">
    <v-tabs v-model="tab" bg-color="transparent" class="px-2" grow>
      <v-tab value="invoices">Daftar Tagihan</v-tab>
      <v-tab value="history">Histori Pembayaran</v-tab>
      <v-tab value="reports">Laporan</v-tab>
    </v-tabs>

    <v-divider />

    <v-window v-model="tab">
      <v-window-item value="invoices">
        <v-card-text>
          <SearchFilter
            v-model:query="query"
            v-model:status="status"
            :showing="filtered.length"
            :total="all.length"
            @reset="resetFilters"
          />

          <TablePayment
            class="mt-6"
            :items="paged"
            :items-per-page="itemsPerPage"
            :page="page"
            :page-count="pageCount"
            @update:page="page = $event"
            @view="onView"
          />
        </v-card-text>
      </v-window-item>

      <v-window-item value="history">
        <v-card-text class="text-medium-emphasis">
          Belum ada histori pembayaran.
        </v-card-text>
      </v-window-item>

      <v-window-item value="reports">
        <v-card-text class="text-medium-emphasis">
          Modul laporan menyusul.
        </v-card-text>
      </v-window-item>
    </v-window>
  </v-card>
</template>

<script setup>
  import { computed, ref, watch } from 'vue'
  import { Payment } from './payment.js'
  import SearchFilter from './search-filter.vue'
  import TablePayment from './table-payment.vue'

  const { invoices } = Payment()

  const tab = ref('invoices')

  // filters
  const query = ref('')
  const status = ref('')

  // pagination
  const page = ref(1)
  const itemsPerPage = 10

  const all = invoices

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    return all.value.filter(i => {
      const matchQ
        = !q
          || i.number.toLowerCase().includes(q)
          || i.residentName.toLowerCase().includes(q)
      const matchStatus = !status.value || i.status === status.value
      return matchQ && matchStatus
    })
  })
  const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / itemsPerPage)))
  const paged = computed(() => {
    const start = (page.value - 1) * itemsPerPage
    return filtered.value.slice(start, start + itemsPerPage)
  })
  watch([query, status], () => (page.value = 1))

  function resetFilters () {
    // eslint-disable-next-line @stylistic/max-statements-per-line
    query.value = ''; status.value = ''
  }
  function onView (item) {
    console.log('view', item)
  }
</script>
