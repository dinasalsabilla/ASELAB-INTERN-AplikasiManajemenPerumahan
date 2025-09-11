<template>
  <v-card rounded="lg" variant="outlined">
    <v-card-text>
      <div class="d-flex align-center mb-3">
        <v-icon class="mr-2" icon="mdi-magnify" />
        <div class="text-subtitle-1 font-weight-bold">Pencarian & Filter</div>
      </div>

      <div class="d-flex flex-column flex-md-row gap-3">
        <v-text-field
          v-model="localQuery"
          class="flex-1"
          density="comfortable"
          hide-details
          placeholder="Cari Penghuni"
          prepend-inner-icon="mdi-magnify"
          rounded="lg"
          variant="outlined"
        />

        <v-select
          v-model="localStatus"
          class="flex-1"
          density="comfortable"
          hide-details
          item-title="label"
          item-value="value"
          :items="statusItems"
          rounded="lg"
          variant="outlined"
        />

        <v-btn
          class="align-self-center"
          prepend-icon="mdi-close"
          rounded="lg"
          variant="text"
          @click="$emit('reset')"
        >
          Reset Filter
        </v-btn>
      </div>

      <div class="text-caption text-medium-emphasis mt-3">
        Menampilkan {{ showing }} dari {{ total }} tagihan
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    query: String,
    status: String,
    showing: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
  })
  const emit = defineEmits(['update:query', 'update:status', 'reset'])

  const localQuery = computed({
    get: () => props.query ?? '',
    set: v => emit('update:query', v),
  })
  const localStatus = computed({
    get: () => props.status ?? '',
    set: v => emit('update:status', v),
  })

  const statusItems = [
    { label: 'Semua Status', value: '' },
    { label: 'Menunggu', value: 'Menunggu' },
    { label: 'Dibayar', value: 'Dibayar' },
    { label: 'Terlambat', value: 'Terlambat' },
  ]
</script>

<style scoped>
.gap-3 { gap: 12px; }
.flex-1 { flex: 1 1 0; }
</style>
