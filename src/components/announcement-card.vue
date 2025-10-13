<template>
  <v-card variant="outlined">
    <v-card-text>
      <div class="font-weight-bold text-body-1 "> {{ title }} </div>
      <div class="font-weight-normal text-body-2 "> {{ date }} </div>
      <div class="font-weight-normal mt-2 text-body-1"> {{ description }} </div>

      <div class="d-flex mt-2">
        <v-chip
          class="font-weight-bold"
          color="teal-darken-1"
          rounded="sm"
          size="small"
          variant="flat"
        >
          <span> {{ kategory }} </span>
        </v-chip>
      </div>

      <div class="align-center d-flex font-weight-normal mt-2">
        <v-icon class="mr-1" size="small">mdi-eye</v-icon>
        <span class="mr-4"> {{ views }} </span>
        <v-icon class="mr-1" size="small">mdi-comment</v-icon>
        <span> {{ comments }} </span>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
  const props = defineProps({
    title: { type: String, required: true },
    date: { type: String, required: true },
    description: { type: String, required: true },
    kategory: { type: String, required: true },
    views: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
  })
</script>
