<template>
  <v-container fluid>
    <FeatureTitle title="Kontak Darurat" />

    <v-row class="ma-1">
      <v-col
        v-for="(item, index) in contacts"
        :key="index"
        cols="12"
        md="4"
        sm="12"
      >
        <ContactCard
          :description="item.description"
          :phone="item.phone"
          :title="item.title"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import ContactCard from '@/components/contact-card.vue'
  import FeatureTitle from '@/components/feature-title.vue'

  const contacts = ref([
    {
      description: '8 AM - 5 PM',
      phone: '(555) 911-0000',
      title: 'Admin',
    },
    {
      description: '8 AM - 5 PM',
      phone: '(555) 987-2100',
      title: 'Kepala Keamanan',
    },
    {
      description: 'Layanan 24 Jam',
      phone: '(555) 987-6543',
      title: 'Satpam',
    },
    {
      description: 'Layanan 24 Jam',
      phone: '110 / (021) 555-0101',
      title: 'Polisi',
    },
  ])
</script>

<route lang="yaml">
meta:
  layout: developer
</route>
