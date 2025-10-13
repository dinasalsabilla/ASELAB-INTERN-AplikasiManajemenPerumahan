<template>
  <v-row>
    <v-col
      v-if="searchConfig.enabled !== false"
      cols="3"
      md="2"
    >
      <v-text-field
        clearable
        density="compact"
        hide-details
        :label="searchConfig.label"
        :model-value="filters.search || ''"
        :placeholder="searchConfig.placeholder || 'Cari'"
        :prepend-inner-icon="searchConfig.icon || 'mdi-magnify'"
        variant="outlined"
        @click:clear="clearSearch"
        @input="emit('filter-change')"
        @update:model-value="updateFilter('search', $event)"
      />
    </v-col>

    <v-col
      v-for="filter in filterDropdowns"
      :key="filter.key"
      class="ml-auto"
      cols="3"
      md="2"
    >
      <v-select
        density="compact"
        hide-details
        :items="filter.options"
        :label="filter.label"
        :model-value="filters[filter.key] || filter.defaultValue"
        variant="outlined"
        @update:model-value="updateAndEmit(filter.key, $event)"
      />
    </v-col>

    <v-col v-if="$slots.customFilters" cols="12">
      <slot :filters="filters" name="customFilters" :update-filter="updateFilter" />
    </v-col>
  </v-row>
</template>

<script setup>
  import { reactive, watch } from 'vue'

  // Props
  const props = defineProps({
    searchConfig: {
      type: Object,
      default: () => ({
        enabled: true,
        placeholder: 'Cari',
        icon: 'mdi-magnify',
      }),
    },
    filterDropdowns: {
      type: Array,
      default: () => [],
    },
    initialFilters: {
      type: Object,
      default: () => ({}),
    },
  })

  // Emits
  const emit = defineEmits(['filter-change', 'filters-updated'])

  // Reactive filters
  const filters = reactive({ ...props.initialFilters })

  // Methods
  const updateFilter = (key, value) => {
    filters[key] = value
    emit('filters-updated', { ...filters })
  }

  const updateAndEmit = (key, value) => {
    updateFilter(key, value)
    emit('filter-change')
  }

  const clearSearch = () => {
    filters.search = ''
    emit('filters-updated', { ...filters })
    emit('filter-change')
  }

  // Watch for prop changes
  watch(() => props.initialFilters, newFilters => {
    Object.assign(filters, newFilters)
  }, { deep: true })
</script>
