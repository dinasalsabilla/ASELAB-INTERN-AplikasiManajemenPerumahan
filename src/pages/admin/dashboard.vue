<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <Greeting />
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-row>
          <v-col cols="12">
            <Summary />
          </v-col>
          <v-col cols="12">
            <Activity />
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" md="6">
        <v-row>
          <v-col cols="12">
            <FinancialAnalysis />
          </v-col>
          <v-col cols="12">
            <Action />
          </v-col>
          <v-col cols="12">
            <ComplaintAnalysis />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<route lang="yaml">
meta:
  layout: admin
</route>

<script setup>
  import Action from '@/components/admin/dashboard/action.vue'
  import Activity from '@/components/admin/dashboard/activity.vue'
  import ComplaintAnalysis from '@/components/admin/dashboard/complaint-analysis.vue'
  import FinancialAnalysis from '@/components/admin/dashboard/financial-analysis.vue'
  import Greeting from '@/components/admin/dashboard/greeting.vue'
  import Summary from '@/components/admin/dashboard/summary.vue'
</script>
