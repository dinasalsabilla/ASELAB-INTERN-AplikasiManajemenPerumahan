<template>
  <v-card class="pa-5" elevation="1" rounded="lg">
    <div class="d-flex align-center mb-4">
      <v-avatar class="mr-2" color="grey-lighten-4" size="28">
        <v-icon color="grey-darken-1" size="18">mdi-phone</v-icon>
      </v-avatar>
      <div class="text-subtitle-1 font-weight-bold">Kontak Darurat</div>
    </div>

    <ContactCard
      v-for="c in contacts"
      :key="c.id"
      class="mb-3"
      :description="c.description"
      :phone="c.phone"
      :title="c.title"
    />
  </v-card>
</template>

<script setup>
  import { ref } from 'vue'
  import ContactCard from '@/components/contact-card.vue'

  const contacts = ref([
    {
      id: 1,
      title: 'Kepala Keamanan',
      description: '24/7 Layanan Darurat',
      phone: '(555) 911-0000',
    },
    {
      id: 2,
      title: 'Satpam Malam',
      description: 'Setiap Hari 6PM–8AM',
      phone: '(555) 987-6543',
    },
    {
      id: 3,
      title: 'Polisi',
      description: '110 / (021) 555-0101',
      phone: '110 / (021) 555-0101',
    },
  ])
</script>
