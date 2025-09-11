<template>
  <v-card class="rounded-lg" :elevation="2">
    <v-card-title class="font-weight-bold">Keuangan & Analisis</v-card-title>
    <v-card-text>
      <v-row>
        <v-col>
          <div>TOTAL PENDAPATAN</div>
          <div class="text-h5 font-weight-bold">Rp12.5 Jt</div>
          <div class="text-green text-caption">+8.2% dari bulan lalu</div>
        </v-col>
        <v-col>
          <div>TOTAL PENGELUARAN</div>
          <div class="text-h5 font-weight-bold">Rp8.2 Jt</div>
          <div class="text-red text-caption">-3.1% dari bulan lalu</div>
        </v-col>
        <v-col>
          <div>PROFIT MARGIN</div>
          <div class="text-h5 font-weight-bold">34.4%</div>
          <div class="text-green text-caption">+2.3% dari bulan lalu</div>
        </v-col>
      </v-row>
      <div class="mt-4" style="height: 200px; background-color: #f0f0f0; display: flex; align-items: center; justify-content: center;">
        <span class="text-grey">Chart Component Goes Here</span>
      </div>
    </v-card-text>
  </v-card>
</template>
