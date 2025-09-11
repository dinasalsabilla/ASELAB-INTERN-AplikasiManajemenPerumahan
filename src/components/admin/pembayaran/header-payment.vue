<template>
  <v-card class="py-6 px-6" rounded="lg" variant="tonal">
    <div class="d-flex align-center justify-space-between">
      <div>
        <div class="text-subtitle-1">Total Pendapatan</div>
        <div class="text-h5 font-weight-bold mt-1">
          {{ formatCurrency(totalRevenue) }}
        </div>
      </div>

      <AddPayment @submit="addInvoice">
        <template #activator="{ props }">
          <v-btn v-bind="props" color="black" prepend-icon="mdi-file-document-plus-outline" rounded="lg">
            Buat Tagihan
          </v-btn>
        </template>
      </AddPayment>
    </div>
  </v-card>
</template>

<script setup>
  import AddPayment from './add-payment.vue'
  import { Payment } from './payment.js'

  const { totalRevenue, addInvoice } = Payment()

  function formatCurrency (n) {
    try {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)
    } catch {
      return `Rp${(n || 0).toLocaleString('id-ID')}`
    }
  }
</script>
