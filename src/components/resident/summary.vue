<template>
  <div class="summary-wrapper">
    <v-card
      class="summary-card pa-6"
      elevation="2"
      rounded="lg"
    >
      <div class="mb-6">
        <h2 class="text-h5 font-weight-bold text-white mb-1">
          Selamat Malam <span class="text-white">Budi</span>
        </h2>
        <p class="text-body-2 text-white">
          Hal penting yang perlu Anda cek hari ini
        </p>
      </div>

      <v-row class="mb-6">
        <v-col cols="12" sm="4">
          <v-card class="stat-card white" elevation="0" rounded="xl">
            <v-card-text class="pa-4">
              <div class="d-flex align-center mb-3">
                <v-icon class="mr-2" size="20">mdi-file-document-outline</v-icon>
                <span class="text-body-2 font-weight-medium">Tagihan</span>
              </div>

              <div class="text-h4 font-weight-bold mb-1">3</div>
              <div class="text-caption text-grey mb-4">Belum dibayar</div>

              <v-btn
                block
                class="text-none"
                color="teal-darken-1"
                rounded="lg"
                size="small"
                variant="flat"
              >
                Bayar sekarang
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" sm="4">
          <v-card class="stat-card white" elevation="0" rounded="xl">
            <v-card-text class="pa-4">
              <div class="d-flex align-center mb-3">
                <v-icon class="mr-2" size="20">mdi-wrench-outline</v-icon>
                <span class="text-body-2 font-weight-medium">Keluhan Aktif</span>
              </div>

              <div class="text-h4 font-weight-bold mb-1">1</div>
              <div class="text-caption text-grey mb-4">Diproses</div>

              <v-btn
                block
                class="text-none"
                color="teal-darken-1"
                rounded="lg"
                size="small"
                variant="flat"
              >
                Lihat
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" sm="4">
          <v-card class="stat-card white" elevation="0" rounded="xl">
            <v-card-text class="pa-4">
              <div class="d-flex align-center mb-3">
                <v-icon class="mr-2" size="20">mdi-bullhorn-outline</v-icon>
                <span class="text-body-2 font-weight-medium">Pengumuman</span>
              </div>

              <div class="text-h4 font-weight-bold mb-1">3</div>
              <div class="text-caption text-grey mb-4">Terbaru minggu ini</div>

              <v-btn
                block
                class="text-none"
                color="teal-darken-1"
                rounded="lg"
                size="small"
                variant="flat"
              >
                Lihat
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="6">
          <v-card class="white" elevation="0" rounded="xl">
            <v-card-text class="pa-5">
              <div class="d-flex align-center mb-3">
                <v-icon class="mr-2" size="20">mdi-home-outline</v-icon>
                <span class="text-body-1 font-weight-bold">Sewa Unit A-12-05</span>
              </div>

              <div class="text-caption text-grey mb-1">Periode Sewa 12 Bulan</div>
              <div class="text-caption text-grey mb-3">Tersisa 7 Bulan</div>

              <v-progress-linear
                class="mb-2"
                color="blue"
                height="8"
                :model-value="58"
                rounded
              />
              <div class="text-caption text-grey text-right mb-3">58%</div>

              <div class="d-flex align-center mb-4">
                <v-icon class="mr-2 text-grey" size="18">mdi-calendar-range</v-icon>
                <span class="text-caption text-grey">Jatuh tempo: 17 Agustus 2025</span>
              </div>

              <div class="text-body-1 font-weight-bold mb-4">
                Cicilan: Rp2.500.000
              </div>

              <v-btn
                class="text-none"
                color="teal-darken-1"
                rounded="lg"
                size="small"
                variant="flat"
              >
                Bayar sekarang
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" sm="6">
          <v-card class="white" elevation="0" rounded="xl">
            <v-card-text class="pa-5">
              <div class="d-flex align-center mb-3">
                <v-icon class="mr-2" size="20">mdi-calendar-blank-outline</v-icon>
                <span class="text-body-1 font-weight-bold">Keluhan</span>
              </div>

              <div class="text-caption text-grey mb-1">Dari Tiket Keluhan Aktif</div>

              <div class="d-flex align-center mb-4 mt-4">
                <v-icon class="mr-2 text-grey" size="20">mdi-clock-outline</v-icon>
                <div>
                  <div class="text-body-2 font-weight-bold mb-1">Lampu Koridor Mati</div>
                  <div class="text-caption text-grey">02 Agustus 2025</div>
                </div>
              </div>

              <v-btn
                block
                class="text-none mt-8"
                color="teal-darken-1"
                rounded="lg"
                size="small"
                variant="flat"
              >
                Menunggu Tinjauan Admin
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script setup>
  const summaryData = {
    greeting: 'Selamat Pagi',
    userName: 'Budi',
    subtitle: 'Hal penting yang perlu Anda cek hari ini',
    stats: [
      {
        icon: 'mdi-file-document-outline',
        title: 'Tagihan',
        count: 3,
        description: 'Belum dibayar',
        buttonText: 'Bayar sekarang',
      },
      {
        icon: 'mdi-wrench-outline',
        title: 'Keluhan Aktif',
        count: 1,
        description: 'Diproses',
        buttonText: 'Lihat',
      },
      {
        icon: 'mdi-bullhorn-outline',
        title: 'Pengumuman',
        count: 3,
        description: 'Terbaru minggu ini',
        buttonText: 'Lihat',
      },
    ],
    unit: {
      name: 'Sewa Unit A-12-05',
      period: 'Periode Sewa 12 Bulan',
      remaining: 'Tersisa 7 Bulan',
      progress: 58,
      dueDate: '17 Agustus 2025',
      installment: 'Rp2.500.000',
    },
    complaint: {
      title: 'Lampu Koridor Mati',
      date: '02 Agustus 2025',
      status: 'Menunggu Tinjauan Admin',
    },
  }
</script>

<style scoped>
.summary-wrapper {
  width: 100%;
}

.summary-card {
  background: linear-gradient(to top right, white, teal, white);
  border: none;
}

.summary-card h2 {
  color: #1a1a1a;
}

.text-primary-dark {
  color: #0d4c4f;
}

.stat-card {
  height: 100%;
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.v-btn {
  text-transform: none;
  font-weight: 500;
  letter-spacing: 0;
}
</style>
