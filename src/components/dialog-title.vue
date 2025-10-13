<template>
  <v-card-title class="d-flex justify-space-between align-center">
    <span class="text-h5">Detail Keluhan</span>
    <v-btn v-if="showCloseButton" icon variant="flat" @click="$emit('close')">
      <v-icon>mdi-close</v-icon>
    </v-btn>
  </v-card-title>
</template>

<script>
  export default {
    name: 'DialogTitle',
    props: {
      showCloseButton: {
        type: Boolean,
        default: true,
      },
    },
    emits: ['close'],
  }
</script>
