<template>
  <v-chip
    class="font-weight-medium"
    :color="chipColor"
    :size="size"
    :text-color="textColor"
    :variant="variant"
  >
    <v-icon v-if="showIcon && statusIcon" class="mr-1" :icon="statusIcon" size="small" />
    {{ displayText }}
  </v-chip>
</template>

<script setup>
  import { computed } from 'vue'

  // Props
  const props = defineProps({
    status: {
      type: String,
      required: true,
    },
    statusConfig: {
      type: Object,
      default: () => ({}),
    // Format:
    // {
    //   'active': {
    //     color: '#e8f5e8',
    //     textColor: '#388e3c',
    //     text: 'Aktif',
    //     icon: 'mdi-check-circle'
    //   },
    //   'inactive': {
    //     color: '#ffebee',
    //     textColor: '#d32f2f',
    //     text: 'Nonaktif',
    //     icon: 'mdi-close-circle'
    //   }
    // }
    },
    size: {
      type: String,
      default: 'small',
    },
    variant: {
      type: String,
      default: 'flat',
    },
    showIcon: {
      type: Boolean,
      default: false,
    },
  })

  // Default status configurations
  const defaultConfigs = {
    // Keluhan statuses
    baru: {
      color: '#e3f2fd',
      textColor: '#1976d2',
      text: 'Baru',
      icon: 'mdi-new-box',
    },
    selesai: {
      color: '#e8f5e8',
      textColor: '#388e3c',
      text: 'Selesai',
      icon: 'mdi-check-circle',
    },
    diproses: {
      color: '#fff3e0',
      textColor: '#f57c00',
      text: 'Diproses',
      icon: 'mdi-clock-outline',
    },

    // General statuses
    aktif: {
      color: '#e8f5e8',
      textColor: '#388e3c',
      text: 'Aktif',
      icon: 'mdi-check-circle',
    },
    nonaktif: {
      color: '#ffebee',
      textColor: '#d32f2f',
      text: 'Nonaktif',
      icon: 'mdi-close-circle',
    },
    pending: {
      color: '#fff3e0',
      textColor: '#f57c00',
      text: 'Pending',
      icon: 'mdi-clock-outline',
    },
    lunas: {
      color: '#e8f5e8',
      textColor: '#388e3c',
      text: 'Lunas',
      icon: 'mdi-check-circle',
    },
    belum_lunas: {
      color: '#ffebee',
      textColor: '#d32f2f',
      text: 'Belum Lunas',
      icon: 'mdi-alert-circle',
    },
    terlambat: {
      color: '#fce4ec',
      textColor: '#ad1457',
      text: 'Terlambat',
      icon: 'mdi-clock-alert',
    },
  }

  // Computed
  const currentConfig = computed(() => {
    const statusKey = props.status.toLowerCase().replace(/\s+/g, '_')
    return props.statusConfig[statusKey]
      || props.statusConfig[props.status]
      || defaultConfigs[statusKey]
      || defaultConfigs[props.status.toLowerCase()]
      || {
        color: '#f5f5f5',
        textColor: '#616161',
        text: props.status,
        icon: 'mdi-help-circle',
      }
  })

  const chipColor = computed(() => currentConfig.value.color)
  const textColor = computed(() => currentConfig.value.textColor)
  const displayText = computed(() => currentConfig.value.text || props.status)
  const statusIcon = computed(() => currentConfig.value.icon)
</script>
