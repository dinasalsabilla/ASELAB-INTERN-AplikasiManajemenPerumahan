<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-6">Manajemen Pembayaran & Tagihan</h2>
      </v-col>

      <v-col cols="12">
        <HeaderPayment />
      </v-col>

      <v-col cols="12">
        <KpisPayment />
      </v-col>

      <v-col cols="12">
        <TabsPayment />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import HeaderPayment from '@/components/admin/pembayaran/header-payment.vue'
  import KpisPayment from '@/components/admin/pembayaran/kpis-payment.vue'
  import TabsPayment from '@/components/admin/pembayaran/tabs-payment.vue'
</script>

<route lang="yaml">
meta:
  layout: admin
</route>
