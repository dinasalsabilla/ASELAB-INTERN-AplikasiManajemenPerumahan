<template>
  <v-container class="pa-6" fluid>
    <v-row>
      <v-col cols="12" lg="9" md="8">
        <ReportCard />

        <v-card class="mt-6 pa-4" elevation="2" rounded="xl">
          <v-tabs v-model="tab" bg-color="transparent" class="mb-4" density="comfortable">
            <v-tab class="mr-2" rounded="lg" value="pengumuman">Pengumuman</v-tab>
            <v-tab rounded="lg" value="kejadian">Laporan Kejadian</v-tab>
          </v-tabs>

          <v-window v-model="tab">
            <v-window-item value="pengumuman">
              <AnnouncementForm />
            </v-window-item>

            <v-window-item value="kejadian">
              <ReportForm />
            </v-window-item>
          </v-window>
        </v-card>
      </v-col>

      <v-col cols="12" lg="3" md="4">
        <ContactCard />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'
  import AnnouncementForm from '@/components/announcement-form.vue'
  import ReportForm from '@/components/report-form.vue'
  import ContactCard from '@/components/security/contact-card.vue'

  const tab = ref('pengumuman')
</script>

<route lang="yaml">
meta:
  layout: security
</route>
