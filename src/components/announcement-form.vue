<template>
  <v-card class="announcement-form-card" elevation="0" style="background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%);">
    <v-card-title class="d-flex justify-space-between align-center text-white pa-4">
      <span class="text-h6 font-weight-medium">Buat Pengumuman</span>
      <v-btn color="white" icon size="small" variant="text">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </v-card-title>

    <v-card-text class="pa-6" style="background: white; border-radius: 0 0 12px 12px;">
      <v-form ref="announcementForm">
        <div class="mb-4">
          <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">Judul</label>
          <v-text-field
            v-model="formData.title"
            density="comfortable"
            hide-details
            placeholder=""
            variant="outlined"
          />
        </div>

        <v-row class="mb-4">
          <v-col cols="12" md="6">
            <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">Subjek</label>
            <v-select
              v-model="formData.subject"
              density="comfortable"
              hide-details
              :items="subjectOptions"
              placeholder="Pilih"
              variant="outlined"
            />
          </v-col>
          <v-col cols="12" md="6">
            <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">Tingkatan Prioritas</label>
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

        <div class="mb-4">
          <label class="text-body-2 font-weight-medium mb-2 d-block text-grey-darken-2">Isi Pengumuman</label>

          <div class="editor-toolbar pa-2 border rounded-t" style="background: #f5f5f5; border-color: #e0e0e0 !important;">
            <v-btn-group density="compact" variant="text">
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-bold</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-italic</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-underline</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-strikethrough</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-link</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-list-bulleted</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-list-numbered</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-format-align-left</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text">
                <v-icon color="grey-darken-1" size="20">mdi-code-tags</v-icon>
              </v-btn>
            </v-btn-group>
          </div>

          <v-textarea
            v-model="formData.content"
            class="rounded-t-0"
            hide-details
            placeholder="Type your message"
            rows="8"
            style="border-top: none !important;"
            variant="outlined"
          />

          <div class="d-flex gap-2 mt-3">
            <v-btn color="grey-darken-1" icon size="small" variant="text">
              <v-icon size="20">mdi-paperclip</v-icon>
            </v-btn>
            <v-btn color="grey-darken-1" icon size="small" variant="text">
              <v-icon size="20">mdi-emoticon-outline</v-icon>
            </v-btn>
            <v-btn color="grey-darken-1" icon size="small" variant="text">
              <v-icon size="20">mdi-image-outline</v-icon>
            </v-btn>
          </div>
        </div>

        <div class="d-flex justify-end gap-3 mt-6">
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
    title: '',
    subject: null,
    priority: null,
    content: '',
  })

  const subjectOptions = [
    'Keamanan',
    'Kebersihan',
    'Fasilitas',
    'Parkir',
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
      title: '',
      subject: null,
      priority: null,
      content: '',
    }
  }
</script>

<style scoped>
.announcement-form-card {
  border-radius: 12px;
  overflow: hidden;
}

.editor-toolbar {
  border-bottom: none !important;
}

:deep(.v-field--variant-outlined) {
  border-radius: 8px;
}

:deep(.v-textarea .v-field--variant-outlined) {
  border-top-left-radius: 0 !important;
  border-top-right-radius: 0 !important;
}

:deep(.v-btn-group) {
  box-shadow: none;
  gap: 4px;
}

:deep(.v-field__outline) {
  border-color: #e0e0e0;
}
</style>
