<template>
  <v-row>
    <!-- Total Tagihan -->
    <v-col cols="12" md="4">
      <v-card class="pa-6" rounded="lg" variant="outlined">
        <div class="d-flex align-center justify-space-between mb-3">
          <div class="text-subtitle-1 font-weight-bold">Total Tagihan</div>
          <div class="text-subtitle-2">{{ paidPercent }}%</div>
        </div>
        <div class="text-h5 font-weight-bold">{{ formatCurrency(totalAmount) }}</div>
        <div class="text-caption mt-1">
          {{ unpaidCount }} Tagihan Belum Dibayar
        </div>
        <v-progress-linear class="mt-4" :model-value="paidPercent" rounded="lg" />
      </v-card>
    </v-col>

    <!-- Jatuh Tempo -->
    <v-col cols="12" md="4">
      <v-card class="pa-6" rounded="lg" variant="outlined">
        <div class="text-subtitle-1 font-weight-bold">Tagihan Jatuh Tempo</div>
        <div class="text-h5 font-weight-bold mt-1">{{ dueSoonCount }}</div>
        <div class="text-caption mt-1">Dalam 7 hari</div>
        <v-progress-linear class="mt-4" :model-value="Math.min(dueSoonCount * 10, 100)" rounded="lg" />
      </v-card>
    </v-col>

    <!-- Terlambat -->
    <v-col cols="12" md="4">
      <v-card class="pa-6" rounded="lg" variant="outlined">
        <div class="text-subtitle-1 font-weight-bold">Terlambat</div>
        <div class="text-h5 font-weight-bold mt-1">{{ lateCount }}</div>
        <div class="text-caption mt-1">Dalam 7 hari</div>
        <v-progress-linear class="mt-4" :model-value="Math.min(lateCount * 10, 100)" rounded="lg" />
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
  import { Payment } from './payment.js'

  const { totalAmount, unpaidCount, paidPercent, dueSoonCount, lateCount } = Payment()

  function formatCurrency (n) {
    try {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)
    } catch {
      return `Rp${(n || 0).toLocaleString('id-ID')}`
    }
  }
</script>
