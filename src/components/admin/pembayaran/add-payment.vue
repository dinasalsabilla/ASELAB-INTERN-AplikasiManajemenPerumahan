<template>
  <span>
    <slot name="activator" :props="{ onClick: () => (open = true) }">
      <v-btn color="primary" rounded="lg" @click="open = true">
        Buat Tagihan
      </v-btn>
    </slot>

    <v-dialog v-model="open" max-width="640">
      <v-card rounded="lg">
        <v-card-title class="text-h6 font-weight-bold">Buat Tagihan</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.number" label="No. Tagihan" rounded="lg" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="form.residentName" label="Nama Penghuni" rounded="lg" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="form.amount"
                label="Jumlah (Rp)"
                rounded="lg"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.dueDate"
                label="Jatuh Tempo"
                rounded="lg"
                type="date"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="form.status"
                :items="['Menunggu','Dibayar','Terlambat']"
                label="Status"
                rounded="lg"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="open = false">Batal</v-btn>
          <v-btn color="primary" rounded="lg" @click="submit">Simpan</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </span>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import { Payment } from './payment.js'

  const emit = defineEmits(['submit'])
  const open = ref(false)
  const { addInvoice } = Payment()

  const form = reactive({
    number: '',
    residentName: '',
    amount: 0,
    dueDate: new Date().toISOString().slice(0, 10),
    status: 'Menunggu',
  })

  function submit () {
    if (!form.number || !form.residentName) return
    const payload = { ...form }
    addInvoice(payload)
    emit('submit', payload)
    Object.assign(form, {
      number: '',
      residentName: '',
      amount: 0,
      dueDate: new Date().toISOString().slice(0, 10),
      status: 'Menunggu',
    })
    open.value = false
  }
</script>
