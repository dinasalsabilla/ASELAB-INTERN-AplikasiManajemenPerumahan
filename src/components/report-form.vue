<template>
  <v-card class="report-form-card" elevation="0" style="background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%);">
    <v-card-title class="d-flex justify-space-between align-center text-white pa-4">
      <span class="text-h6 font-weight-medium">Buat Laporan</span>
      <v-btn color="white" icon size="small" variant="text">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </v-card-title>

    <v-divider />

    <v-card-text class="pa-6" style="background: white; border-radius: 0 0 12px 12px;">
      <v-form ref="reportForm">
        <div class="mb-5">
          <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">
            Jenis Kejadian
          </label>
          <v-select
            v-model="formData.incidentType"
            density="comfortable"
            hide-details
            :items="incidentTypes"
            placeholder="Pilih Jenis Kejadian"
            variant="outlined"
          />
        </div>

        <v-row class="mb-5">
          <v-col cols="12" md="6">
            <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">
              Lokasi Kejadian
            </label>
            <v-text-field
              v-model="formData.location"
              density="comfortable"
              hide-details
              variant="outlined"
            />
          </v-col>
          <v-col cols="12" md="6">
            <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">
              Tingkatan Prioritas
            </label>
            <v-select
              v-model="formData.priority"
              density="comfortable"
              hide-details
              :items="priorityOptions"
              placeholder="Pilih"
              variant="outlined"
            />
          </v-col>
        </v-row>

        <div class="mb-5">
          <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">
            Deskripsi Kejadian
          </label>
          <v-textarea
            v-model="formData.description"
            hide-details
            placeholder="Jelaskan detail kejadian yang terjadi..."
            rows="5"
            variant="outlined"
          />
        </div>

        <div class="mb-6">
          <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">
            Tindakan Yang Diambil
          </label>
          <v-textarea
            v-model="formData.action"
            hide-details
            placeholder="Jelaskan tindakan yang telah dilakukan..."
            rows="5"
            variant="outlined"
          />
        </div>

        <div class="d-flex justify-end gap-3">
          <v-btn
            class="text-none px-6"
            color="grey-darken-1"
            size="large"
            variant="outlined"
            @click="handleCancel"
          >
            Batal
          </v-btn>
          <v-btn
            class="text-none px-6"
            color="grey-darken-1"
            size="large"
            variant="outlined"
            @click="handleSaveDraft"
          >
            Simpan Draft
          </v-btn>
          <v-btn
            class="text-none px-6"
            color="teal-darken-1"
            size="large"
            @click="handleSubmit"
          >
            Kirim
          </v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup>
  import { ref } from 'vue'

  const formData = ref({
    incidentType: null,
    location: '',
    priority: null,
    description: '',
    action: '',
  })

  const incidentTypes = [
    'Pencurian',
    'Kebakaran',
    'Kecelakaan',
    'Kerusakan Fasilitas',
    'Gangguan Keamanan',
    'Kehilangan Barang',
    'Tamu Mencurigakan',
    'Lainnya',
  ]

  const priorityOptions = [
    'Rendah',
    'Sedang',
    'Tinggi',
    'Mendesak',
  ]

  const handleCancel = () => {
    formData.value = {
      incidentType: null,
      location: '',
      priority: null,
      description: '',
      action: '',
    }
  }
</script>

<style scoped>
.report-form-card {
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}

:deep(.v-field--variant-outlined) {
  border-radius: 8px;
}

:deep(.v-field__outline) {
  border-color: #e0e0e0;
}

:deep(.v-select .v-field__input) {
  color: #9e9e9e;
}

:deep(.v-textarea .v-field__input) {
  padding-top: 12px;
}
</style>
