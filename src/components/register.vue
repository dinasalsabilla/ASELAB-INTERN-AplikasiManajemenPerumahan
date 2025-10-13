<template>
  <v-container class="pa-0" fluid>
    <v-row no-gutters>
      <!-- Sisi Kiri - Gambar -->
      <v-col class="d-none d-md-flex pa-0" cols="12" md="6">
        <div class="image-container">
          <v-img class="image-fixed" cover position="top center" :src="imageSrc" />
        </div>
      </v-col>

      <!-- Sisi Kanan - Form -->
      <v-col class="form-side pa-0" cols="12" md="6">
        <div class="form-content">
          <!-- Tombol Tutup -->
          <div class="d-flex justify-end mb-4">
            <v-btn color="grey" icon variant="text" @click="onClose">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </div>

          <!-- Judul -->
          <div class="mb-6">
            <h1 class="text-h5 font-weight-bold mb-1">{{ title }}</h1>
            <p class="text-body-2 text-grey-darken-1">{{ subtitle }}</p>
          </div>

          <!-- Form -->
          <v-form ref="formRef">
            <!-- Kode Unik KK (hanya untuk resident) -->
            <div v-if="showFamilyFields" class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">
                Kode Unik Kepala Keluarga
              </label>
              <v-text-field
                v-model="form.kodeUnik"
                density="comfortable"
                hide-details
                placeholder="Masukkan kode unik dari kepala keluarga"
                variant="outlined"
              />
            </div>

            <!-- Nama Lengkap -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">Nama Lengkap</label>
              <v-text-field
                v-model="form.namaLengkap"
                density="comfortable"
                hide-details
                placeholder="Nama lengkap anda"
                variant="outlined"
              />
            </div>

            <!-- Email -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">Email</label>
              <v-text-field
                v-model="form.email"
                density="comfortable"
                hide-details
                placeholder="Masukkan email aktif"
                type="email"
                variant="outlined"
              />
            </div>

            <!-- Username -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">Username</label>
              <v-text-field
                v-model="form.username"
                density="comfortable"
                hide-details
                placeholder="Buat username anda"
                variant="outlined"
              />
            </div>

            <!-- Kata Sandi -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">Kata Sandi</label>
              <v-text-field
                v-model="form.password"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                density="comfortable"
                hide-details
                placeholder="Buat kata sandi"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                @click:append-inner="showPassword = !showPassword"
              />
            </div>

            <!-- Konfirmasi Kata Sandi -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">Konfirmasi Kata Sandi</label>
              <v-text-field
                v-model="form.confirmPassword"
                :append-inner-icon="showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'"
                density="comfortable"
                hide-details
                placeholder="Konfirmasi kata sandi"
                :type="showConfirmPassword ? 'text' : 'password'"
                variant="outlined"
                @click:append-inner="showConfirmPassword = !showConfirmPassword"
              />
            </div>

            <!-- Hubungan dengan KK (hanya untuk resident) -->
            <div v-if="showFamilyFields" class="mb-4">
              <label class="text-body-2 font-weight-medium mb-2 d-block">
                Hubungan dengan Kepala Keluarga
              </label>
              <v-select
                v-model="form.hubungan"
                density="comfortable"
                hide-details
                :items="hubunganItems"
                placeholder="Pilih hubungan"
                variant="outlined"
              />
            </div>

            <!-- Tombol Daftar -->
            <v-btn
              block
              class="text-none mt-6 mb-4"
              color="teal-darken-2"
              elevation="0"
              size="large"
              @click="onSubmit"
            >
              Daftar
            </v-btn>

            <!-- Link Login -->
            <div class="text-center mb-8">
              <span class="text-body-2">Sudah punya akun? </span>
              <a class="text-teal-darken-2 text-decoration-none font-weight-medium" href="/login">
                Masuk
              </a>
            </div>
          </v-form>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

  const props = defineProps({
    role: { type: String, required: true }, // 'resident' | 'developer' | 'admin' | 'security'
    showFamilyFields: { type: Boolean, default: false },
    imageSrc: { type: String, default: '/regist.png' },
    title: { type: String, default: 'Registrasi' },
    subtitle: { type: String, default: 'Bergabung dengan komunitas perumahan' },
  })

  const router = useRouter()

  const form = ref({
    kodeUnik: '',
    namaLengkap: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    hubungan: null,
  })

  const showPassword = ref(false)
  const showConfirmPassword = ref(false)

  const hubunganItems = ref([
    'Kepala Keluarga',
    'Istri',
    'Anak',
    'Orang Tua',
    'Mertua',
    'Cucu',
    'Saudara Kandung',
    'Lainnya',
  ])

  function onSubmit () {
    // Tidak ada penyimpanan data → langsung ke dashboard role
    router.push(`/${props.role}/dashboard`)
  }

  function onClose () {
    router.push('/')
  }
</script>

<style scoped>
.image-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 50vw;
  height: 100vh;
  z-index: 1;
}
.image-fixed { width: 100%; height: 100%; }

.form-side {
  background-color: white;
  position: relative;
  z-index: 2;
  margin-left: 50vw;
}
.form-content {
  padding: 24px 48px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

label { color: #424242; }
a { color: #00796b; }
a:hover { text-decoration: underline !important; }

@media (max-width: 960px) {
  .form-side { margin-left: 0; }
  .form-content { padding: 24px; min-height: auto; justify-content: flex-start; }
  .image-container { display: none; }
}
</style>
