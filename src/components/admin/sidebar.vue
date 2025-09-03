<template>
  <v-navigation-drawer
    v-model="drawer"
    permanent
    :rail="rail"
    @click="rail = false"
  >
    <v-list>
      <v-list-item
        prepend-icon="mdi-home-roof"
        title="MyNeighbour"
      >
        <template #append>
          <v-btn
            icon="mdi-close"
            variant="plain"
            @click.stop="rail = !rail"
          />
        </template>
      </v-list-item>
    </v-list>

    <v-list density="compact" nav>
      <v-list-item
        prepend-icon="mdi-home-outline"
        title="Halaman Utama"
        value="halamanutama"
      />
      <v-list-item
        prepend-icon="mdi-account-multiple-outline"
        title="Data Penghuni"
        value="datapenghuni"
      />
      <v-list-item
        prepend-icon="mdi-home-group"
        title="Data Unit"
        value="dataunit"
      />
      <v-list-item
        prepend-icon="mdi-wallet-outline"
        title="Pembayaran"
        value="pembayaran"
      />
      <v-list-item
        prepend-icon="mdi-wrench-outline"
        title="Keluhan"
        value="keluhan"
      />
      <v-list-item
        prepend-icon="mdi-forum-outline"
        title="Pengumuman"
        value="pengumuman"
      />
      <v-list-item
        prepend-icon="mdi-headphones"
        title="Kontak & CS"
        value="kontakcs"
      />
      <v-list-item
        prepend-icon="mdi-shield-lock-outline"
        title="Keamanan"
        value="keamanan"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
  import { ref } from 'vue'

  const drawer = ref(true)
  const rail = ref(true)
</script>
