<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-4">Manajemen Keluhan & Permintaan</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <SfComplaints />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <TableComplaints />
      </v-col>
    </v-row>
  </v-container>
</template>

<route lang="yaml">
meta:
  layout: admin
</route>

<script setup>
  import SfComplaints from '@/components/admin/keluhan/sf-complaints.vue'
  import TableComplaints from '@/components/admin/keluhan/table-complaints.vue'
</script>
