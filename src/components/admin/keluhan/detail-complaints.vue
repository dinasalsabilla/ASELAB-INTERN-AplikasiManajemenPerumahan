<template>
  <v-dialog v-model="showDetailModal" max-width="600px">
    <v-card rounded="lg">
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h6">Detail Keluhan</span>
        <v-btn icon variant="flat" @click="showDetailModal = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-row v-if="selectedComplaint">
            <!-- Complaint Summary Section -->
            <v-col class="d-flex align-start mb-4" cols="12">
              <v-icon color="grey-lighten-1" size="48">mdi-note-text-outline</v-icon>
              <div class="ml-4">
                <div class="text-h6">{{ selectedComplaint.title }}</div>
                <div class="text-subtitle-1 text-grey">{{ selectedComplaint.unit }}</div>
              </div>
            </v-col>

            <!-- Complaint Details Table -->
            <v-col cols="12">
              <v-table density="compact">
                <tbody>
                  <tr>
                    <td>Nama Penghuni</td>
                    <td>{{ selectedComplaint.residentName }}</td>
                  </tr>
                  <tr>
                    <td>Tanggal</td>
                    <td>{{ selectedComplaint.date }}</td>
                  </tr>
                  <tr>
                    <td>Deskripsi Keluhan</td>
                    <td>{{ selectedComplaint.description }}</td>
                  </tr>
                  <tr>
                    <td>Kategori</td>
                    <td>
                      <v-chip color="grey-lighten-1" size="small" variant="tonal">
                        {{ selectedComplaint.category }}
                      </v-chip>
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-col>

            <!-- Severity and Solution Section -->
            <v-col cols="12">
              <h3 class="text-h6 mb-2">Tingkat Kerusakan</h3>
              <v-radio-group v-model="selectedComplaint.severity" hide-details>
                <v-radio label="Rendah" value="Rendah" />
                <v-radio label="Tinggi" value="Tinggi" />
              </v-radio-group>
            </v-col>

            <v-col cols="12">
              <h3 class="text-h6 mb-2">Saran Penyelesaian</h3>
              <v-textarea
                v-model="solutionText"
                hide-details
                label="Tambahkan saran atau balasan"
                rows="3"
                variant="outlined"
              />
              <div class="d-flex justify-end mt-2">
                <v-btn color="primary" @click="submitSolution">Kirim Balasan</v-btn>
              </div>
            </v-col>

            <!-- Status Dropdown and Action Buttons -->
            <v-col cols="12">
              <v-select
                v-model="selectedStatus"
                hide-details
                :items="statusOptions"
                label="Pilih Status"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions class="d-flex justify-end pa-4">
        <v-btn color="primary" rounded="lg" @click="saveAndSubmit">Simpan & Kirim</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
  import { ref } from 'vue'
  import { useComplaints } from '@/components/admin/keluhan/useComplaints.js'

  const { selectedComplaint, showDetailModal } = useComplaints()

  // DUMMY STATE
  const solutionText = ref('')
  const selectedStatus = ref('')
  const statusOptions = ['Terima & Verifikasi', 'Tolak', 'Tandai Selesai']

  const submitSolution = () => {
    console.log('Solution submitted:', solutionText.value)
  // Logika untuk mengirim solusi ke API
  }

  const saveAndSubmit = () => {
    console.log('Saved and submitted:', selectedStatus.value)
    // Logika untuk menyimpan perubahan status dan solusi
    showDetailModal.value = false
  }
</script>
