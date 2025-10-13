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
  layout: admin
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
    { id: 1, tanggal: '2025-08-01', judul: 'Lampu Koridor Rusak', nama: 'Budi Santoso', status: 'baru', unit: 'A-12', deskripsi: 'Lampu dapur mati total sejak kemarin malam.', kategori: 'Listrik', tingkatKerusakan: 'rendah', saran: 'Coba periksa MCB Panel listrik, jika masih mati hubungi admin kembali.', gambar: null },
    { id: 2, tanggal: '2025-08-05', judul: 'Pintu Lobby Seret', nama: 'Siti Rahayu', status: 'selesai', unit: 'B-05', deskripsi: 'Pintu lobby seret dan berbunyi, sulit dibuka dan ditutup.', kategori: 'Lain-lain', tingkatKerusakan: 'rendah', saran: 'Sudah diperbaiki, semoga tidak terjadi lagi.', gambar: null },
    { id: 3, tanggal: '2025-08-08', judul: 'Keran Bocor di Kamar', nama: 'Ahmad Fauzi', status: 'diproses', unit: 'C-08', deskripsi: 'Keran air di kamar mandi bocor, sudah dilaporkan 2 hari lalu.', kategori: 'Air', tingkatKerusakan: 'tinggi', saran: 'Segera hubungi tim teknisi untuk perbaikan.', gambar: null },
    { id: 4, tanggal: '2025-08-10', judul: 'Listrik Mati', nama: 'Dewi Lestari', status: 'baru', unit: 'D-10', deskripsi: 'Listrik padam di seluruh unit.', kategori: 'Listrik', tingkatKerusakan: 'tinggi', saran: 'Segera cek sumber listrik utama.', gambar: null },
    { id: 5, tanggal: '2025-08-12', judul: 'AC Tidak Dingin', nama: 'Joko Widodo', status: 'selesai', unit: 'A-15', deskripsi: 'AC di ruang tamu tidak dingin dan mengeluarkan bunyi aneh.', kategori: 'Elektronik', tingkatKerusakan: 'rendah', saran: 'Sudah diservis dan dibersihkan.', gambar: null },
    { id: 6, tanggal: '2025-08-15', judul: 'Cat Dinding Mengelupas', nama: 'Ani Yudhoyono', status: 'baru', unit: 'B-18', deskripsi: 'Cat di dinding kamar tidur mengelupas akibat rembesan air.', kategori: 'Bangunan', tingkatKerusakan: 'rendah', saran: 'Tolong siapkan tim untuk pengecatan ulang.', gambar: null },
    { id: 7, tanggal: '2025-08-18', judul: 'Sinyal WiFi Lemah', nama: 'Rudi Hartono', status: 'selesai', unit: 'C-20', deskripsi: 'Sinyal WiFi di unit sangat lemah, sering terputus.', kategori: 'Internet', tingkatKerusakan: 'rendah', saran: 'Sudah ditambahkan repeater sinyal.', gambar: null },
    { id: 8, tanggal: '2025-08-20', judul: 'Toilet Mampet', nama: 'Putri Salsabila', status: 'diproses', unit: 'D-22', deskripsi: 'Toilet di kamar mandi mampet dan tidak bisa digunakan.', kategori: 'Air', tingkatKerusakan: 'tinggi', saran: 'Sedang dalam proses perbaikan oleh tim plumbing.', gambar: null },
    { id: 9, tanggal: '2025-08-22', judul: 'Kaca Pecah', nama: 'Eko Sulistyo', status: 'baru', unit: 'A-25', deskripsi: 'Kaca jendela kamar pecah saat hujan deras.', kategori: 'Bangunan', tingkatKerusakan: 'tinggi', saran: 'Tolong siapkan tim untuk penggantian kaca.', gambar: null },
    { id: 10, tanggal: '2025-08-25', judul: 'Kebersihan Kurang', nama: 'Lina Indriani', status: 'selesai', unit: 'B-28', deskripsi: 'Area koridor lantai 3 terlihat kotor dan banyak sampah.', kategori: 'Kebersihan', tingkatKerusakan: 'rendah', saran: 'Sudah dibersihkan, kebersihan akan ditingkatkan.', gambar: null },
    { id: 11, tanggal: '2025-08-26', judul: 'Pipa Air Bocor', nama: 'Dani Pratama', status: 'baru', unit: 'C-30', deskripsi: 'Pipa air di bawah wastafel bocor, air menetes terus.', kategori: 'Air', tingkatKerusakan: 'tinggi', saran: 'Akan segera dicek oleh tim teknisi.', gambar: null },
    { id: 12, tanggal: '2025-08-28', judul: 'Gembok Pagar Rusak', nama: 'Fajar Kurniawan', status: 'selesai', unit: 'D-32', deskripsi: 'Gembok pagar masuk sudah berkarat dan sulit dibuka.', kategori: 'Lain-lain', tingkatKerusakan: 'rendah', saran: 'Sudah diganti dengan gembok baru.', gambar: null },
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

  const handleSubmission = updatedData => {
    console.log('Data yang diperbarui dari dialog:', updatedData)

    const index = allItems.value.findIndex(item => item.id === updatedData.id)
    if (index !== -1) {
      allItems.value[index] = updatedData
    }

    dialog.value = false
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
