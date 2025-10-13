<template>
  <v-container class="fill-height bg-white" fluid>
    <v-row align="center" justify="center">
      <v-col class="text-center" cols="12">
        <h1 class="text-h4 font-weight-bold text-black"> Pilih Peran Anda </h1>
        <p class="text-body-1 font-weight-normal text-grey-darken-1">
          Silakan pilih peran yang sesuai dengan akses yang Anda butuhkan
        </p>

        <v-row class="mt-10" justify="center">
          <v-col
            v-for="role in roles"
            :key="role.id"
            class="d-flex justify-center"
            cols="12"
            lg="2"
            md="4"
            sm="6"
          >
            <v-card
              class="role-card"
              elevation="2"
              height="200"
              hover
              rounded="lg"
              width="200"
              @click="router.push(role.route)"
            >
              <v-card-text class="d-flex flex-column align-center justify-center fill-height">
                <v-icon class="mb-4" :icon="role.icon" size="80" />
                <div class="text-h6 font-weight-bold"> {{ role.name }} </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'

  const router = useRouter()

  const roles = ref([
    {
      id: 1,
      name: 'Pengelola',
      icon: 'mdi-account-tie',
      route: '/developer/register',
    },
    {
      id: 2,
      name: 'Admin',
      icon: 'mdi-account-cog',
      route: '/admin/register',
    },
    {
      id: 3,
      name: 'Satpam',
      icon: 'mdi-account-tie-hat',
      route: '/security/register',
    },
    {
      id: 4,
      name: 'Kepala Keluarga',
      icon: 'mdi-account',
      route: '/resident/register',
    },
    {
      id: 5,
      name: 'Anggota Keluarga',
      icon: 'mdi-account-group',
      route: '/resident/register',
    },
  ])
</script>

<style scoped>
.role-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.role-card :hover {
  transform: translateY(-2px);
  border-color: teal;
}

.role-card .v-icon {
  color: teal;
}
</style>

<route lang="yaml">
meta:
  layout: auth
</route>
