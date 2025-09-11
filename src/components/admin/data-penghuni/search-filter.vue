<template>
  <v-card rounded="lg" variant="outlined">
    <v-card-text>
      <div class="text-subtitle-1 font-weight-bold mb-2">
        <v-icon class="mr-2" icon="mdi-magnify" /> Pencarian & Filter Penghuni
      </div>

      <v-text-field
        v-model="localQuery"
        class="mb-2"
        density="comfortable"
        hide-details
        placeholder="Cari nama, unit, atau email..."
        prepend-inner-icon="mdi-magnify"
        rounded="lg"
        variant="outlined"
      />

      <v-select
        v-model="localStatus"
        class="mb-2"
        density="comfortable"
        hide-details
        item-title="label"
        item-value="value"
        :items="statusItems"
        placeholder="Semua Status"
        rounded="lg"
        variant="outlined"
      />

      <v-text-field
        hide-details
        readonly
        rounded="lg"
        variant="outlined"
      >
        <template #append-inner>
          <v-btn prepend-icon="mdi-close" variant="text" @click="$emit('reset')">Reset Filter</v-btn>
        </template>
      </v-text-field>

      <div class="text-caption text-medium-emphasis mt-2">
        Menampilkan {{ showing }} dari {{ total }} penghuni
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    modelValue: String, // (opsional bila ingin v-model tunggal)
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
    { label: 'Aktif', value: 'Aktif' },
    { label: 'Tidak Aktif', value: 'Tidak Aktif' },
  ]
</script>
