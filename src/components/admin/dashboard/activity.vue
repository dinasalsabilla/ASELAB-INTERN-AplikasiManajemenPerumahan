<template>
  <v-card rounded="lg">
    <v-card-title class="d-flex align-center justify-space-between">
      <span class="font-weight-bold">Aktivitas Terbaru</span>
      <v-btn append-icon="mdi-chevron-down" size="small" variant="outlined">
        Today
      </v-btn>
    </v-card-title>

    <v-divider />

    <v-card-text>
      <v-row>
        <v-col cols="12" md="5">
          <v-list class="py-0" lines="two">
            <v-list-item
              v-for="activity in activities"
              :key="activity.id"
              :active="selectedActivity && selectedActivity.id === activity.id"
              class="mb-2"
              rounded="lg"
              @click="selectedActivity = activity"
            >
              <template #prepend>
                <v-avatar :color="activity.avatarColor">
                  <span class="text-white font-weight-bold">{{ activity.initials }}</span>
                </v-avatar>
              </template>

              <v-list-item-title class="font-weight-medium">{{ activity.title }}</v-list-item-title>
              <v-list-item-subtitle>{{ activity.subtitle }}</v-list-item-subtitle>

              <template #append>
                <v-chip :color="activity.statusColor" label size="small" variant="tonal">
                  {{ activity.status }}
                </v-chip>
              </template>
            </v-list-item>
          </v-list>
          <div class="text-center mt-2">
            <v-icon color="grey">mdi-chevron-down</v-icon>
          </div>
        </v-col>

        <v-divider class="d-none d-md-block" vertical />

        <v-col v-if="selectedActivity" cols="12" md="7">
          <div class="pa-md-4">
            <div class="d-flex align-start justify-space-between mb-4">
              <div class="d-flex align-center">
                <v-avatar class="mr-3" :color="selectedActivity.avatarColor">
                  <span class="text-white font-weight-bold">{{ selectedActivity.initials }}</span>
                </v-avatar>
                <div>
                  <p class="font-weight-medium">{{ selectedActivity.title }}</p>
                  <v-chip :color="selectedActivity.statusColor" label size="x-small" variant="tonal">
                    {{ selectedActivity.status }}
                  </v-chip>
                </div>
              </div>
              <span class="text-caption text-grey">{{ selectedActivity.timestamp }}</span>
            </div>

            <div class="mt-4">
              <div v-for="detail in selectedActivity.details" :key="detail.label" class="d-flex justify-space-between mb-3">
                <span class="text-grey">{{ detail.label }}</span>
                <span class="font-weight-medium text-right">{{ detail.value }}</span>
              </div>
            </div>

            <div class="text-center mt-8">
              <v-btn class="font-weight-bold" color="primary" variant="text">
                Lihat Detail
              </v-btn>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup>
  import { ref } from 'vue'

  // Helper untuk format mata uang
  const formatCurrency = value => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value).replace('IDR', 'Rp')
  }

  // Data dummy untuk aktivitas
  const activities = ref([
    {
      id: 1,
      initials: 'SM',
      avatarColor: 'grey',
      title: 'Iuran untuk Unit B12 telah dibayar',
      subtitle: 'Tagihan & Pembayaran',
      status: 'Selesai',
      statusColor: 'success',
      timestamp: '9:15 AM',
      details: [
        { label: 'Tanggal Bayar', value: '5 Agustus 2025' },
        { label: 'Nominal', value: formatCurrency(1_500_000) },
        { label: 'Keterangan', value: 'Iuran Bulanan' },
      ],
    },
    {
      id: 2,
      initials: 'DJ',
      avatarColor: 'grey-darken-1',
      title: 'Kebocoran Pipa Unit B3',
      subtitle: 'Keluhan & Permintaan',
      status: 'Diproses',
      statusColor: 'warning',
      timestamp: 'Kemarin',
      details: [
        { label: 'Tanggal Lapor', value: '28 Agustus 2025' },
        { label: 'Prioritas', value: 'Tinggi' },
        { label: 'Petugas', value: 'Tim Teknisi' },
      ],
    },
    {
      id: 3,
      initials: 'SM',
      avatarColor: 'grey',
      title: 'Pintu rusak Unit A1',
      subtitle: 'Keluhan & Permintaan',
      status: 'Baru',
      statusColor: 'info',
      timestamp: '2 hari lalu',
      details: [
        { label: 'Tanggal Lapor', value: '27 Agustus 2025' },
        { label: 'Prioritas', value: 'Sedang' },
        { label: 'Keterangan', value: 'Engsel pintu lepas' },
      ],
    },
  ])

  // Menyimpan item aktivitas yang sedang dipilih, defaultnya item pertama
  const selectedActivity = ref(activities.value[0])
</script>

<style scoped>
/* Memberi highlight pada item list yang aktif/terpilih */
.v-list-item--active {
  background-color: rgba(var(--v-theme-primary), 0.1);
  color: var(--v-theme-primary);
}
</style>
