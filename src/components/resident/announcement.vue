<template>
  <v-card
    class="announcements-card"
    elevation="0"
    rounded="xl"
  >
    <v-card-text class="pa-6">
      <div class="mb-4">
        <h3 class="text-h6 font-weight-bold mb-1">Pengumuman Terbaru</h3>
        <p class="text-body-2 text-grey">Dari admin, pengelola, dan keamanan</p>
      </div>

      <div class="announcements-list">
        <v-card
          v-for="(announcement, index) in announcements"
          :key="index"
          class="announcement-item mb-3"
          elevation="0"
          outlined
          rounded="lg"
        >
          <v-card-text class="pa-4">
            <div class="d-flex justify-space-between align-start mb-2">
              <h4 class="text-body-1 font-weight-bold mb-2">
                {{ announcement.title }}
              </h4>
              <div class="text-caption text-grey text-no-wrap ml-2">
                {{ announcement.date }} · {{ announcement.category }}
              </div>
            </div>

            <p class="text-body-2 text-grey mb-3 announcement-text">
              {{ announcement.description }}
            </p>

            <v-btn
              class="text-none"
              color="grey-darken-1"
              rounded="lg"
              size="small"
              variant="outlined"
            >
              <v-icon class="mr-1" size="18">mdi-comment-outline</v-icon>
              Komentar
            </v-btn>
          </v-card-text>
        </v-card>
      </div>

      <v-btn
        block
        class="text-none mt-2"
        color="teal-darken-1"
        rounded="lg"
        size="large"
        variant="outlined"
      >
        Lihat Semua Pengumuman
      </v-btn>
    </v-card-text>
  </v-card>
</template>

<script setup>
  const announcements = [
    {
      title: 'Pemadaman Air Terjadwal',
      description: 'Akan ada pemadaman air untuk perbaikan pipa induk pada...',
      date: '02 Agustus 2025',
      category: 'Pengelola',
    },
    {
      title: 'Pemadaman Air Terjadwal',
      description: 'Akan ada pemadaman air untuk perbaikan pipa induk pada...',
      date: '02 Agustus 2025',
      category: 'Pengelola',
    },
    {
      title: 'Pemadaman Air Terjadwal',
      description: 'Akan ada pemadaman air untuk perbaikan pipa induk pada...',
      date: '02 Agustus 2025',
      category: 'Pengelola',
    },
  ]
</script>

<style scoped>
.announcements-card {
  background: white;
  border: 1px solid #f0f0f0;
  height: 100%;
}

.announcements-list {
  max-height: 500px;
  overflow-y: auto;
  margin-bottom: 16px;
}

.announcement-item {
  border: 1px solid #e0e0e0;
  transition: all 0.2s ease;
  background: #fafafa;
}

.announcement-item:hover {
  border-color: #4ab8bb;
  box-shadow: 0 2px 8px rgba(74, 184, 187, 0.1);
}

.announcement-text {
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.text-no-wrap {
  white-space: nowrap;
}

.announcements-list::-webkit-scrollbar {
  width: 6px;
}

.announcements-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.announcements-list::-webkit-scrollbar-thumb {
  background: #bbb;
  border-radius: 10px;
}

.announcements-list::-webkit-scrollbar-thumb:hover {
  background: #999;
}
</style>
