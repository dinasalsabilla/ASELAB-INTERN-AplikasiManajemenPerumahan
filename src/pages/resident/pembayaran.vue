<template>
  <v-container class="pa-4" fluid>
    <!-- Header Card -->
    <v-card
      class="header-card mb-6"
      elevation="0"
      rounded="xl"
    >
      <v-card-text class="pa-6">
        <div class="d-flex justify-space-between align-center">
          <div>
            <h2 class="text-h5 font-weight-bold mb-1">Pembayaran</h2>
            <p class="text-body-2 text-grey">Kelola tagihan bulanan & cicilan</p>
          </div>

          <div class="d-flex ga-2">
            <v-btn
              class="text-none"
              :color="activeTab === 'daftar' ? 'white' : 'grey'"
              rounded="lg"
              :variant="activeTab === 'daftar' ? 'flat' : 'outlined'"
              @click="activeTab = 'daftar'"
            >
              Daftar Tagihan
            </v-btn>
            <v-btn
              class="text-none"
              :color="activeTab === 'riwayat' ? 'teal-darken-1' : 'grey'"
              rounded="lg"
              :variant="activeTab === 'riwayat' ? 'tonal' : 'outlined'"
              @click="activeTab = 'riwayat'"
            >
              Riwayat Transaksi
            </v-btn>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <v-card
      class="table-card"
      elevation="0"
      rounded="xl"
    >
      <v-card-text class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-6">Tagihan Bulanan</h3>

        <v-data-table
          class="tagihan-table"
          :headers="headers"
          hide-default-footer
          :items="tagihanList"
          :items-per-page="10"
        >
          <template #item-jumlah="{ item }">
            <span class="font-weight-medium">{{ formatCurrency(item.jumlah) }}</span>
          </template>

          <template #item-status="{ item }">
            <v-chip
              class="font-weight-medium text-white"
              color="green-lighten-1"
              rounded="lg"
              size="small"
              variant="flat"
            >
              {{ item.status }}
            </v-chip>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'

  const activeTab = ref('riwayat')

  const headers = [
    { title: 'Jenis Tagihan', key: 'jenis', align: 'start' },
    { title: 'Tanggal', key: 'tanggal', align: 'start' },
    { title: 'Jumlah', key: 'jumlah', align: 'start' },
    { title: 'Metode Pembayaran', key: 'metode', align: 'start' },
    { title: 'Status', key: 'status', align: 'start' },
  ]

  const tagihanList = [
    {
      jenis: 'Listrik',
      tanggal: '16/09/2025',
      jumlah: 750_000,
      metode: 'Transfer Bank',
      status: 'Selesai',
    },
    {
      jenis: 'Air',
      tanggal: '16/09/2025',
      jumlah: 750_000,
      metode: 'E-Wallet',
      status: 'Selesai',
    },
    {
      jenis: 'Sampah',
      tanggal: '16/09/2025',
      jumlah: 850_000,
      metode: 'Tunai',
      status: 'Selesai',
    },
  ]

  const formatCurrency = amount => {
    return `Rp${amount.toLocaleString('id-ID')}`
  }
</script>

<style scoped>
.header-card {
  background: white;
  border: 1px solid #f0f0f0;
}

.table-card {
  background: white;
  border: 1px solid #f0f0f0;
}

.tagihan-table {
  background: transparent;
}
</style>

<route lang="yaml">
meta:
  layout: resident
</route>
