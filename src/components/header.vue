<template>
  <v-app-bar :elevation="1">
    <template #append>
      <v-btn icon="mdi-bell-badge-outline" variant="plain" />
      <v-btn icon="mdi-account-circle-outline" variant="plain" />
    </template>
  </v-app-bar>
</template>

<style scoped>
  .v-app-bar {
    position: fixed;
  }
</style>
