<template>
  <div class="d-flex align-center justify-end">
    <v-btn
      :disabled="currentPage === 1"
      icon
      size="small"
      variant="text"
      @click="prevPage"
    >
      <v-icon>mdi-chevron-left</v-icon>
    </v-btn>

    <span class="text-caption text-grey">
      Halaman {{ currentPage }} dari {{ totalPages }}
    </span>

    <v-btn
      :disabled="currentPage === totalPages"
      icon
      size="small"
      variant="text"
      @click="nextPage"
    >
      <v-icon>mdi-chevron-right</v-icon>
    </v-btn>
  </div>
</template>

<script setup>
  import { defineEmits, defineProps } from 'vue'

  const props = defineProps({
    currentPage: {
      type: Number,
      required: true,
    },
    totalPages: {
      type: Number,
      required: true,
    },
  })

  const emit = defineEmits(['update:page'])

  const prevPage = () => {
    if (props.currentPage > 1) {
      emit('update:page', props.currentPage - 1)
    }
  }

  const nextPage = () => {
    if (props.currentPage < props.totalPages) {
      emit('update:page', props.currentPage + 1)
    }
  }
</script>
