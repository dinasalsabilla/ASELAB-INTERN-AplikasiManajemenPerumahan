<template>
  <v-navigation-drawer
    v-model="drawer"
    color="teal-darken-1"
    permanent
    :rail="rail"
    @click="rail = false"
  >
    <v-list>
      <v-list-item title="MyNeighbour">
        <template #title>
          <v-img
            v-if="!rail"
            src="/sidebar.png"
          />
        </template>

        <template #append>
          <v-btn
            icon="mdi-close"
            variant="plain"
            @click.stop="rail = !rail"
          />
        </template>
      </v-list-item>
    </v-list>

    <v-list density="default" nav>
      <v-list-item
        prepend-icon="mdi-home-outline"
        title="Halaman Utama"
        to="/resident/dashboard"
      />
      <v-list-item
        prepend-icon="mdi-wallet-outline"
        title="Pembayaran"
        to="/resident/pembayaran"
      />
      <v-list-item
        prepend-icon="mdi-wrench-outline"
        title="Keluhan"
        to="/resident/keluhan"
      />
      <v-list-item
        prepend-icon="mdi-headphones"
        title="Kontak"
        to="/resident/kontak"
      />
      <v-list-item
        prepend-icon="mdi-forum-outline"
        title="Pengumuman"
        to="/resident/pengumuman"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'

  const drawer = ref(true)
  const rail = ref(true)
</script>
