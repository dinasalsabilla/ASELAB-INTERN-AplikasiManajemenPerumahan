<template>
  <v-row class="d-flex align-center">
    <v-col cols="auto">
      <span class="text-caption text-grey">Data per halaman:</span>
    </v-col>
    <v-col cols="auto">
      <v-select
        density="compact"
        hide-details
        :items="itemsPerPageOptions"
        :model-value="itemsPerPage"
        variant="outlined"
        @update:model-value="updateItemsPerPage"
      />
    </v-col>
  </v-row>
</template>

<script setup>
  import { defineEmits, defineProps } from 'vue'

  const props = defineProps({
    itemsPerPage: {
      type: Number,
      required: true,
    },
    itemsPerPageOptions: {
      type: Array,
      default: () => [10, 20, 30],
    },
  })

  const emit = defineEmits(['update:items-per-page'])

  const updateItemsPerPage = value => {
    emit('update:items-per-page', value)
  }
</script>
