<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="8">
        <v-row>
          <v-col cols="12">
            <FinancialAnalysis />
          </v-col>
          <v-col cols="12">
            <Activity />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import Activity from '@/components/admin/dashboard/activity.vue'
  import FinancialAnalysis from '@/components/admin/dashboard/financial-analysis.vue'
</script>

<route lang="yaml">
meta:
  layout: developer
</route>
