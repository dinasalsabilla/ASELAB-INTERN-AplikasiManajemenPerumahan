<template>
  <v-card rounded="lg" variant="outlined">
    <v-table class="rounded-lg" density="comfortable">
      <thead>
        <tr>
          <th class="text-left">Tanggal Masuk</th>
          <th class="text-left">Unit</th>
          <th class="text-left">Nama Penghuni</th>
          <th class="text-left">Email</th>
          <th class="text-left">Telepon</th>
          <th class="text-left">Status</th>
          <th class="text-left">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ formatDate(item.joinedAt) }}</td>
          <td>{{ item.unit }}</td>
          <td>{{ item.name }}</td>
          <td>
            <a class="text-primary text-decoration-none" :href="`mailto:${item.email}`">
              {{ item.email }}
            </a>
          </td>
          <td>{{ item.phone || '—' }}</td>
          <td>
            <v-chip
              :color="item.status === 'Aktif' ? 'success' : undefined"
              size="small"
              variant="flat"
            >
              {{ item.status }}
            </v-chip>
          </td>
          <td class="d-flex gap-2">
            <v-btn icon variant="text" @click="$emit('view', item)">
              <v-icon icon="mdi-eye-outline" />
            </v-btn>
            <v-btn icon variant="text" @click="$emit('toggle', item)">
              <v-icon :icon="item.status === 'Aktif' ? 'mdi-account-off' : 'mdi-account-check'" />
            </v-btn>
            <v-btn color="error" icon variant="text" @click="$emit('remove', item)">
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

  const emit = defineEmits(['update:page', 'view', 'edit', 'toggle', 'remove'])

  const localPage = computed({
    get: () => props.page,
    set: v => emit('update:page', v),
  })

  function formatDate (iso) {
    // 2022-11-11 -> 11/11/2022 (ikuti preferensimu)
    const d = new Date(iso)
    const dd = d.getDate().toString().padStart(2, '0')
    const mm = (d.getMonth() + 1).toString().padStart(2, '0')
    const yyyy = d.getFullYear()
    return `${dd}/${mm}/${yyyy}`
  }
</script>
