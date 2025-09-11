<template>
  <v-card rounded="lg" variant="outlined">
    <v-table class="rounded-lg" density="comfortable">
      <thead>
        <tr>
          <th class="text-left">Unit</th>
          <th class="text-left">Varian</th>
          <th class="text-left">Luas</th>
          <th class="text-left">Harga</th>
          <th class="text-left">Transaksi</th>
          <th class="text-left">Status</th>
          <th class="text-left">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in items" :key="u.id">
          <td>{{ u.code }}</td>

          <td>
            <div class="font-weight-medium">{{ u.variantName }}</div>
            <div class="text-caption text-medium-emphasis">{{ u.variantNote }}</div>
          </td>

          <td>{{ u.area }}m²</td>

          <td>{{ formatPrice(u.price) }}</td>

          <td>
            <v-chip size="small" variant="elevated">{{ u.transaction }}</v-chip>
          </td>

          <td>
            <v-chip
              :color="u.status === 'Dihuni' ? undefined : undefined"
              size="small"
              variant="tonal"
            >
              {{ u.status }}
            </v-chip>
          </td>

          <td class="d-flex gap-2">
            <v-btn icon variant="text" @click="$emit('view', u)">
              <v-icon icon="mdi-eye-outline" />
            </v-btn>
            <v-btn icon variant="text" @click="$emit('toggle', u)">
              <v-icon :icon="u.status === 'Dihuni' ? 'mdi-home-remove' : 'mdi-home-check'" />
            </v-btn>
            <v-btn color="error" icon variant="text" @click="$emit('remove', u)">
              <v-icon icon="mdi-trash-can-outline" />
            </v-btn>
          </td>
        </tr>

        <tr v-if="!items?.length">
          <td class="text-center text-medium-emphasis py-10" colspan="7">
            Tidak ada data.
          </td>
        </tr>
      </tbody>
    </v-table>

    <div class="d-flex align-center justify-end pa-4">
      <v-pagination
        v-model="localPage"
        density="comfortable"
        :length="pageCount"
        rounded="circle"
      />
    </div>
  </v-card>
</template>

<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    items: { type: Array, default: () => [] },
    page: { type: Number, default: 1 },
    itemsPerPage: { type: Number, default: 10 },
    pageCount: { type: Number, default: 1 },
  })
  const emit = defineEmits(['update:page', 'view', 'toggle', 'remove'])

  const localPage = computed({
    get: () => props.page,
    set: v => emit('update:page', v),
  })

  function formatPrice (n) {
    try {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
    } catch {
      return `Rp${(n ?? 0).toLocaleString('id-ID')}`
    }
  }
</script>
