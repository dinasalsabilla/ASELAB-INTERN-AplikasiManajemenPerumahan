<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h5 font-weight-bold">Data Penghuni</h1>
      </v-col>

      <v-col cols="12">
        <v-card rounded="lg" variant="outlined">
          <v-card-text class="d-flex align-center justify-space-between">
            <div class="text-h5 font-weight-medium">Manajemen Data Penghuni</div>
            <AddResident @submit="addResident">
              <template #activator="{ props }">
                <v-btn prepend-icon="mdi-account-plus" rounded="lg" variant="outlined" v-bind="props">
                  Tambah Penghuni
                </v-btn>
              </template>
            </AddResident>
          </v-card-text>

          <v-divider />

          <v-card-text>
            <SearchFilter
              v-model:query="query"
              v-model:status="status"
              :showing="filtered.length"
              :total="all.length"
              @reset="resetFilters"
            />

            <TableResident
              class="mt-6"
              :items="paged"
              :items-per-page="itemsPerPage"
              :page="page"
              :page-count="pageCount"
              @edit="onEdit"
              @remove="onRemove"
              @toggle="onToggle"
              @update:page="page = $event"
              @view="onView"
            />

            <div class="text-body-2 mt-4 text-medium-emphasis">
              Total Penghuni: {{ all.length }} |
              Aktif: {{ activeCount }} |
              Tidak Aktif: {{ inactiveCount }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { computed, ref, watch } from 'vue'
  import AddResident from '@/components/admin/data-penghuni/add-resident.vue'
  import { Resident } from '@/components/admin/data-penghuni/resident.js'
  import SearchFilter from '@/components/admin/data-penghuni/search-filter.vue'
  import TableResident from '@/components/admin/data-penghuni/table-resident.vue'

  const { residents, addResident, updateResident, removeResident } = Resident()

  // filters
  const query = ref('')
  const status = ref('')

  // pagination
  const page = ref(1)
  const itemsPerPage = 10

  const all = residents

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    return all.value.filter(r => {
      const matchQ
        = !q
          || r.name.toLowerCase().includes(q)
          || r.unit.toLowerCase().includes(q)
          || r.email.toLowerCase().includes(q)
      const matchStatus = !status.value || r.status === status.value
      return matchQ && matchStatus
    })
  })

  const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / itemsPerPage)))
  const paged = computed(() => {
    const start = (page.value - 1) * itemsPerPage
    return filtered.value.slice(start, start + itemsPerPage)
  })

  watch([query, status], () => (page.value = 1))

  const activeCount = computed(() => all.value.filter(r => r.status === 'Aktif').length)
  const inactiveCount = computed(() => all.value.filter(r => r.status === 'Tidak Aktif').length)

  function resetFilters () {
    query.value = ''
    status.value = ''
  }

  function onView (item) {
    // tempatkan navigasi/detail modal sesuai kebutuhanmu
    console.log('view', item)
  }
  function onEdit (item) {
    updateResident({ ...item }) // contoh; biasanya buka dialog edit
  }
  function onToggle (item) {
    updateResident({ ...item, status: item.status === 'Aktif' ? 'Tidak Aktif' : 'Aktif' })
  }
  function onRemove (item) {
    removeResident(item.id)
  }
</script>

<route lang="yaml">
meta:
  layout: admin
</route>
