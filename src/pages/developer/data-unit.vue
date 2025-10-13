<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold">Data Unit</h2>
      </v-col>

      <v-col cols="12">
        <v-card rounded="lg" variant="outlined">
          <v-card-text class="d-flex align-center justify-space-between">
            <div class="text-h5 font-weight-medium">Manajemen Data Unit</div>

            <AddUnit @submit="addUnit">
              <template #activator="{ props }">
                <v-btn prepend-icon="mdi-home-plus" rounded="lg" variant='outlined' v-bind="props">
                  Tambah Unit
                </v-btn>
              </template>
            </AddUnit>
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

            <TableUnit
              class="mt-6"
              :items="paged"
              :items-per-page="itemsPerPage"
              :page="page"
              :page-count="pageCount"
              @remove="onRemove"
              @toggle="onToggle"
              @update:page="page = $event"
              @view="onView"
            />

            <div class="text-body-2 mt-4 text-medium-emphasis">
              Total Unit: {{ all.length }}
              | Terjual: {{ soldCount }}
              | Disewa: {{ rentedCount }}
              | Tersedia: {{ availableCount }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { computed, ref, watch } from 'vue'
  import AddUnit from '@/components/admin/data-unit/add-unit.vue'
  import SearchFilter from '@/components/admin/data-unit/search-filter.vue'
  import TableUnit from '@/components/admin/data-unit/table-unit.vue'
  import { Unit } from '@/components/admin/data-unit/unit.js'

  const { units, addUnit, updateUnit, removeUnit } = Unit()

  // filters
  const query = ref('')
  const status = ref('')

  // pagination
  const page = ref(1)
  const itemsPerPage = 10

  const all = units

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    return all.value.filter(u => {
      const matchQ
        = !q
          || u.code.toLowerCase().includes(q)
          || u.variantName.toLowerCase().includes(q)
          || (u.variantNote || '').toLowerCase().includes(q)
      const matchStatus = !status.value || u.status === status.value
      return matchQ && matchStatus
    })
  })

  const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / itemsPerPage)))
  const paged = computed(() => {
    const start = (page.value - 1) * itemsPerPage
    return filtered.value.slice(start, start + itemsPerPage)
  })

  watch([query, status], () => (page.value = 1))

  // summary counters (sederhana, bisa disesuaikan ke kebutuhan bisnis)
  const soldCount = computed(() => filtered.value.filter(u => ['KPR', 'Jual'].includes(u.transaction)).length)
  const rentedCount = computed(() => filtered.value.filter(u => u.transaction === 'Sewa').length)
  const availableCount = computed(() => filtered.value.filter(u => u.status === 'Kosong').length)

  function resetFilters () {
    query.value = ''
    status.value = ''
  }

  function onView (item) {
    console.log('view unit', item)
  }
  function onToggle (item) {
    updateUnit({ ...item, status: item.status === 'Dihuni' ? 'Kosong' : 'Dihuni' })
  }
  function onRemove (item) {
    removeUnit(item.id)
  }
</script>

<route lang="yaml">
meta:
  layout: developer
</route>
