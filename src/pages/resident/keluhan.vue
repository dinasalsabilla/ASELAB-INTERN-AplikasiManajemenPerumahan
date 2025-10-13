<template>
  <v-container fluid>
    <FeatureTitle title="Manajemen Keluhan & Permintaan" />

    <v-row class="mt-n4">
      <v-col cols="12">
        <SearchFilter
          :filter-dropdowns="filterKeluhan"
          :search-config="searchConfig"
          @filters-updated="handleFiltersUpdated"
        />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <TableComplaints
          hide-nama-penghuni
          :items="paginatedAndFilteredItems"
          :loading="loading"
          @view-detail="showDetail"
        />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="6">
        <PaginationControl
          :items-per-page="itemsPerPage"
          @update:items-per-page="handleItemsPerPageChange"
        />
      </v-col>

      <v-col cols="6">
        <PageNavigation
          :current-page="currentPage"
          :total-pages="totalPages"
          @update:page="handlePageChange"
        />
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" max-width="600">
      <DetailComplaints v-if="selectedItem" :item="selectedItem" @close-dialog="dialog = false" />
    </v-dialog>
  </v-container>
</template>

<route lang="yaml">
meta:
  layout: resident
</route>

<script setup>
  import { computed, ref } from 'vue'
  import DetailComplaints from '@/components/admin/keluhan/detail-complaints.vue'
  import TableComplaints from '@/components/admin/keluhan/table-complaints.vue'
  import FeatureTitle from '@/components/feature-title.vue'
  import PageNavigation from '@/components/page-navigation.vue'
  import PaginationControl from '@/components/pagination-control.vue'
  import SearchFilter from '@/components/search-filter.vue'

  const allItems = ref([
    { id: 1, tanggal: '2025-08-01', judul: 'Lampu Koridor Rusak', nama: 'Budi Santoso', status: 'selesai', unit: 'A-12', deskripsi: 'Lampu dapur mati total sejak kemarin malam.', kategori: 'Listrik', tingkatKerusakan: 'rendah', saran: 'Coba periksa MCB Panel listrik, jika masih mati hubungi admin kembali.', gambar: null },
    { id: 2, tanggal: '2025-08-05', judul: 'Pintu Lobby Seret', nama: 'Siti Rahayu', status: 'selesai', unit: 'B-05', deskripsi: 'Pintu lobby seret dan berbunyi, sulit dibuka dan ditutup.', kategori: 'Lain-lain', tingkatKerusakan: 'rendah', saran: 'Sudah diperbaiki, semoga tidak terjadi lagi.', gambar: null },
    { id: 3, tanggal: '2025-08-08', judul: 'Keran Bocor di Kamar', nama: 'Ahmad Fauzi', status: 'diproses', unit: 'C-08', deskripsi: 'Keran air di kamar mandi bocor, sudah dilaporkan 2 hari lalu.', kategori: 'Air', tingkatKerusakan: 'tinggi', saran: 'Segera hubungi tim teknisi untuk perbaikan.', gambar: null },
    { id: 4, tanggal: '2025-08-10', judul: 'Listrik Mati', nama: 'Dewi Lestari', status: 'baru', unit: 'D-10', deskripsi: 'Listrik padam di seluruh unit.', kategori: 'Listrik', tingkatKerusakan: 'tinggi', saran: 'Segera cek sumber listrik utama.', gambar: null },
  ])

  const currentPage = ref(1)
  const dialog = ref(false)
  const filters = ref({})
  const itemsPerPage = ref(10)
  const loading = ref(false)
  const selectedItem = ref(null)

  const searchConfig = {
    placeholder: 'Cari',
  }

  const filterKeluhan = [
    {
      key: 'status',
      options: ['Semua', 'Baru', 'Diproses', 'Selesai'],
      defaultValue: 'Semua',
    },
  ]

  const showDetail = item => {
    selectedItem.value = item
    dialog.value = true
  }

  const handleFiltersUpdated = newFilters => {
    filters.value = newFilters
    currentPage.value = 1
  }

  const handleItemsPerPageChange = newValue => {
    itemsPerPage.value = newValue
    currentPage.value = 1
  }

  const handlePageChange = newPage => {
    currentPage.value = newPage
  }

  const filteredItems = computed(() => {
    if (filters.value.status === 'Semua' || !filters.value.status) {
      return allItems.value
    }
    return allItems.value.filter(item => item.status === filters.value.status.toLowerCase())
  })

  const paginatedAndFilteredItems = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return filteredItems.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredItems.value.length / itemsPerPage.value)
  })
</script>
