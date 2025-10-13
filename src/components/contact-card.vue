<template>
  <v-card class="align-center d-flex pa-2" variant="outlined">
    <v-avatar class="mr-2" color="white" size="50">
      <v-icon color="grey-lighten-1" size="35">mdi-account</v-icon>
    </v-avatar>

    <div class="d-flex align-end justify-space-between flex-grow-1">
      <div>
        <div class="text-body-1 font-weight-bold text-black"> {{ title }} </div>
        <div class="text-body-2 font-weight-normal text-black"> {{ description }} </div>
        <div class="text-body-2 font-weight-normal text-blue"> {{ phone }} </div>
      </div>
      <v-btn color="teal-darken-1" size="small" variant="flat"> Hubungi </v-btn>
    </div>
  </v-card>
</template>

<script setup>
  const props = defineProps({
    title: { type: String, required: true },
    description: { type: String, default: '' },
    phone: { type: String, required: true },
  })
</script>
