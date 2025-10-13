<template>
  <v-dialog v-model="dialog" max-width="600">
    <v-card>
      <DialogTitle @close-dialog="dialog = false" />

      <v-card-text>
        <v-container>
          <InfoComplaint />
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
  import DialogTitle from '@/components/dialog-title.vue'
  import InfoComplaint from './info-complaint.vue'

  export default {
    components: {
      DialogTitle,
      InfoComplaint,
    },
    data () {
      return {
        dialog: true,
      }
    },
  }
</script>
