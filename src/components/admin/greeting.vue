<template>
  <div>
    <h1 class="text-h5">
      <span class="font-weight-normal text-black">{{ greeting }}&nbsp;</span>
      <span class="font-weight-bold text-teal">{{ userName }}</span>
    </h1>
    <h1 class="font-weight-normal text-grey-darken-1 text-subtitle-1">
      {{ formattedDate }}
    </h1>
  </div>
</template>

<script setup>
  import { computed, onMounted, ref } from 'vue'

  const greeting = computed(() => {
    const currentHour = new Date().getHours()
    if (currentHour >= 4 && currentHour < 10) {
      return 'Selamat Pagi'
    } else if (currentHour >= 10 && currentHour < 15) {
      return 'Selamat Siang'
    } else if (currentHour >= 15 && currentHour < 19) {
      return 'Selamat Sore'
    } else {
      return 'Selamat Malam'
    }
  })

  const props = defineProps({
    userName: {
      default: 'Penghuni',
      required: true,
      type: String,
    },
  })

  const formattedDate = ref('')

  const setDate = () => {
    const options = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
    formattedDate.value = new Intl.DateTimeFormat('id-ID', options).format(new Date())
  }

  onMounted(() => {
    setDate()
  })
</script>
