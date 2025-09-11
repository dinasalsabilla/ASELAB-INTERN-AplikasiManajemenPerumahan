<template>
  <span>
    <slot name="activator" :props="{ onClick: () => (open = true) }">
      <v-btn color="primary" rounded="xl" @click="open = true">
        Tambah Penghuni
      </v-btn>
    </slot>

    <v-dialog v-model="open" max-width="560">
      <v-card rounded="xl">
        <v-card-title class="text-h6 font-weight-bold">Tambah Penghuni</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.name" label="Nama Penghuni" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.unit" label="Unit" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.email" label="Email" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.phone" label="Telepon" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="form.status"
                :items="['Aktif', 'Tidak Aktif']"
                label="Status"
                rounded="xl"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.joinedAt"
                label="Tanggal Masuk"
                rounded="xl"
                type="date"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn rounded="xl" variant="text" @click="open = false">Batal</v-btn>
          <v-btn color="primary" rounded="xl" @click="submit">Simpan</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </span>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  const emit = defineEmits(['submit'])
  const open = ref(false)

  const form = reactive({
    name: '',
    unit: '',
    email: '',
    phone: '',
    status: 'Aktif',
    joinedAt: new Date().toISOString().slice(0, 10),
  })

  function submit () {
    if (!form.name || !form.unit) return
    emit('submit', { ...form })
    Object.assign(form, {
      name: '',
      unit: '',
      email: '',
      phone: '',
      status: 'Aktif',
      joinedAt: new Date().toISOString().slice(0, 10),
    })
    open.value = false
  }
</script>
