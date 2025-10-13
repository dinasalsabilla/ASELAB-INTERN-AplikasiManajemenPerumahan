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
        to="/developer/dashboard"
      />
      <v-list-item
        prepend-icon="mdi-account-multiple-outline"
        title="Data Penghuni"
        to="/developer/data-penghuni"
      />
      <v-list-item
        prepend-icon="mdi-home-group"
        title="Data Unit"
        to="/developer/data-unit"
      />
      <v-list-item
        prepend-icon="mdi-wallet-outline"
        title="Pembayaran"
        to="/developer/pembayaran"
      />
      <v-list-item
        prepend-icon="mdi-wrench-outline"
        title="Keluhan"
        to="/developer/keluhan"
      />
      <v-list-item
        prepend-icon="mdi-forum-outline"
        title="Pengumuman"
        to="/developer/pengumuman"
      />
      <v-list-item
        prepend-icon="mdi-headphones"
        title="Kontak"
        to="/developer/kontak"
      />
      <v-list-item
        prepend-icon="mdi-shield-lock-outline"
        title="Keamanan"
        to="/developer/keamanan"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'

  const drawer = ref(true)
  const rail = ref(true)
</script>
