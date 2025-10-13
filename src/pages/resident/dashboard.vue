<template>
  <v-container class="pa-4" fluid>

    <!-- Unit & Keluhan Cards Section -->
    <!-- <UnitCards class="mt-4" /> -->

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <Summary />
      </v-col>
      <v-col cols="12" md="4">
        <Announcements />
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <Activity />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import Activity from '@/components/admin/dashboard/activity.vue'
  import Announcements from '@/components/resident/announcement.vue'
  import Summary from '@/components/resident/summary.vue'
</script>

<route lang="yaml">
meta:
  layout: resident
</route>
