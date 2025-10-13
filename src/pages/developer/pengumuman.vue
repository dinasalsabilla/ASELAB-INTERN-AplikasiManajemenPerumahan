<template>
  <v-container fluid>
    <FeatureTitle title="Pengumuman & Info" />

    <v-row class="ma-1">
      <v-col
        v-for="(announcement, index) in announcements"
        :key="index"
        cols="12"
        md="12"
        sm="12"
      >
        <AnnouncementCard
          :comments="announcement.comments"
          :date="announcement.date"
          :description="announcement.description"
          :kategory="announcement.kategory"
          :title="announcement.title"
          :views="announcement.views"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import AnnouncementCard from '@/components/announcement-card.vue'
  import FeatureTitle from '@/components/feature-title.vue'

  const announcements = ref([
    {
      title: 'Pemadaman Air Terjadwal',
      date: '01/10/2025',
      description:
        'Akan ada pemadaman air untuk perbaikan pipa induk pada hari Minggu, 5 Oktober 2025 pukul 08:00-11:00 WIB. Mohon persiapan air secukupnya.',
      kategory: 'Maintenance',
      views: 0,
      comments: 0,
    },
    {
      title: 'Kerja Bakti Minggu Ini',
      date: '30/09/2025',
      description:
        'Kerja bakti akan diadakan pada hari Sabtu, 4 Oktober 2025 pukul 07:00 WIB. Dimohon kehadiran seluruh warga untuk membersihkan lingkungan sekitar.',
      kategory: 'Maintenance',
      views: 0,
      comments: 0,
    },
    {
      title: 'Informasi Kenaikan Iuran Bulanan',
      date: '29/09/2025',
      description:
        'Sehubungan dengan peningkatan biaya operasional, iuran bulanan akan disesuaikan mulai bulan Oktober 2025. Detail lebih lanjut akan disampaikan di grup WA.',
      kategory: 'Maintenance',
      views: 0,
      comments: 0,
    },
  ])
</script>

<route lang="yaml">
meta:
  layout: developer
</route>
