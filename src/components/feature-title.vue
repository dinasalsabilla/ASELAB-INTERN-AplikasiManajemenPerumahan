<template>
  <v-card flat>
    <v-card-title class="font-weight-bold text-h5"> {{ title }} </v-card-title>
  </v-card>
</template>

<script setup>
  const props = defineProps({
    title: { type: String, required: true },
  })
</script>
