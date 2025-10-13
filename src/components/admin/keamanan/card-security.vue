<template>
  <v-card
    class="card-security mx-auto"
    flat
    variant="outlined"
  >
    <v-card-item>
      <div>
        <div class="text-body-1 font-weight-bold text-black">
          {{ title }}
        </div>
        <div class="text-body-2 font-weight-normal text-black">
          {{ date }}
        </div>
      </div>
    </v-card-item>

    <v-card-text class="pb-0 text-body-2 font-weight-normal text-black">
      {{ description }}
    </v-card-text>

    <v-card-actions class="d-flex justify-end pr-4 pb-4">
      <v-btn
        class="text-caption font-weight-medium text-white"
        density="default"
        min-width="100"
        style="background-color: #00897B;"
      >
        Detail
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
  import { defineProps } from 'vue'

  const props = defineProps({
    date: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  })
</script>

<style scoped>
.card-security {
  max-width: 500px;
}
</style>
