<template>
  <v-container class="pa-0 d-flex justify-center">
    <div class="wrapper">
      <!-- Tombol kecil di pojok kanan atas -->
      <v-btn
        class="path-btn"
        icon
        size="small"
        variant="outlined"
      >
        <v-icon>mdi-square-edit-outline</v-icon>
      </v-btn>

      <!-- 3 tombol utama -->
      <div class="action-group">
        <v-btn
          class="action-btn"
          variant="outlined"
        >
          <v-icon start>mdi-account-plus</v-icon>
          Tambah Penghuni
        </v-btn>

        <v-btn
          class="action-btn"
          variant="outlined"
        >
          <v-icon start>mdi-message-text-outline</v-icon>
          Buat Pengumuman
        </v-btn>

        <v-btn
          class="action-btn"
          variant="outlined"
        >
          <v-icon start>mdi-shield-account-outline</v-icon>
          Hubungi Security
        </v-btn>
      </div>
    </div>
  </v-container>
</template>

<style scoped>
.wrapper {
  position: relative;
  border: 1px solid #dcdcdc;
  border-radius: 14px;
  padding: 20px 24px;
  background: #fff;
}

.path-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  min-width: 36px !important;
  height: 36px !important;
  border-radius: 10px !important;
}

.action-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

.action-btn {
  border-radius: 12px !important;
  text-transform: none !important;
  font-weight: 500 !important;
  padding: 8px 16px !important;
}
</style>
