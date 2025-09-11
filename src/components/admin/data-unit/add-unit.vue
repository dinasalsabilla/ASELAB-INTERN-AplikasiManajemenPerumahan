<template>
  <span>
    <slot name="activator" :props="{ onClick: () => (open = true) }">
      <v-btn rounded="lg" @click="open = true">
        Tambah Unit
      </v-btn>
    </slot>

    <v-dialog v-model="open" max-width="640">
      <v-card rounded="lg">
        <v-card-title class="text-h5 font-weight-bold">Tambah Unit</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="4">
              <v-text-field v-model="form.code" label="Nomor Unit" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field v-model="form.variantName" label="Varian" rounded="xl" variant="outlined" />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field v-model="form.variantNote" label="Catatan Varian (mis. 3KT/2KM)" rounded="xl" variant="outlined" />
            </v-col>

            <v-col cols="12" md="4">
              <v-text-field
                v-model.number="form.area"
                label="Luas (m²)"
                rounded="lg"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field
                v-model.number="form.price"
                label="Harga (Rp)"
                rounded="lg"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-select
                v-model="form.transaction"
                :items="['KPR','Sewa','Jual']"
                label="Transaksi"
                rounded="lg"
                variant="outlined"
              />
            </v-col>

            <v-col cols="12" md="4">
              <v-select
                v-model="form.status"
                :items="['Dihuni','Kosong']"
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
    code: '',
    variantName: '',
    variantNote: '',
    area: 0,
    price: 0,
    transaction: 'KPR',
    status: 'Kosong',
  })

  function submit () {
    if (!form.code || !form.variantName) return
    emit('submit', { ...form })
    Object.assign(form, {
      code: '',
      variantName: '',
      variantNote: '',
      area: 0,
      price: 0,
      transaction: 'KPR',
      status: 'Kosong',
    })
    open.value = false
  }
</script>
