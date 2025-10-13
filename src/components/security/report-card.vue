<template>
  <v-card class="emergency-card" elevation="1" rounded="lg">
    <div class="header-gradient d-flex flex-column align-center justify-center">
      <div class="text-h4 font-weight-bold text-white text-center">Laporan Darurat</div>
      <v-btn
        class="mt-4"
        color="teal-darken-2"
        rounded="lg"
        size="small"
        variant="flat"
      >
        Lihat Seluruh Laporan
      </v-btn>
    </div>

    <div class="content-area">
      <v-row dense>
        <v-col v-for="r in reports" :key="r.id" cols="12" md="6">
          <v-card class="report-card pa-4 d-flex" rounded="lg" variant="outlined">
            <div class="icon-tile mr-4">
              <v-icon color="white" size="30">mdi-file-document-outline</v-icon>
            </div>

            <div class="flex-grow-1 d-flex flex-column">
              <div class="font-weight-medium text-subtitle-1 mb-1">
                {{ r.title }}
              </div>

              <div class="text-caption text-medium-emphasis mb-2 two-line">
                {{ r.desc }}
              </div>

              <div class="d-flex justify-space-between align-center">
                <div class="d-flex flex-wrap">
                  <v-chip
                    v-for="(chip, i) in r.chips"
                    :key="i"
                    class="mr-2 mb-1 text-capitalize"
                    :color="chipColor(chip)"
                    size="x-small"
                    variant="tonal"
                  >
                    {{ chip }}
                  </v-chip>
                </div>

                <v-btn
                  class="px-0 text-none"
                  color="teal-darken-2"
                  size="small"
                  variant="text"
                >
                  Lihat Detail
                  <v-icon end size="18">mdi-arrow-right</v-icon>
                </v-btn>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </v-card>
</template>

<script setup>
  import { ref } from 'vue'

  const reports = ref([
    {
      id: 1,
      title: 'Laporan Pencurian Motor',
      desc: 'Kejadian kehilangan kendaraan bermotor...',
      chips: ['Tinggi', 'Baru'],
    },
    {
      id: 2,
      title: 'Laporan Kebisingan',
      desc: 'Laporan terkait suara bising yang...',
      chips: ['Rendah', 'Diproses'],
    },
    {
      id: 3,
      title: 'Tamu Mencurigakan',
      desc: 'Adanya orang asing atau tamu yang berperilaku...',
      chips: ['Sedang', 'Diproses'],
    },
    {
      id: 4,
      title: 'Barang Hilang',
      desc: 'Terakhir dilihat di sekitar blok B...',
      chips: ['Rendah', 'Diproses'],
    },
  ])

  const chipColor = label => {
    const map = {
      Tinggi: 'red',
      Sedang: 'orange',
      Rendah: 'green',
      Baru: 'indigo',
      Diproses: 'amber',
      Selesai: 'teal',
    }
    return map[label] || 'primary'
  }
</script>

<style scoped>
.emergency-card {
  overflow: hidden;
}

.header-gradient {
  padding: 28px 20px 36px;
  background: linear-gradient(180deg, #0aa286 0%, #15b39b 40%, #eaf7f4 100%);
}

.content-area {
  background: #fff;
  padding: 20px 24px 28px;
  border-bottom-left-radius: 18px;
  border-bottom-right-radius: 18px;
}

.report-card {
  display: flex;
  align-items: flex-start;
}

.icon-tile {
  width: 56px;
  height: 56px;
  min-width: 56px;
  border-radius: 10px;
  background: linear-gradient(180deg, #0a66c2 0%, #0b59a8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.two-line {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
