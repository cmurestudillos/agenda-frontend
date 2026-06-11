<template>
  <div id="app">
    <Toast />
    <ConfirmDialog />
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import Toast from 'primevue/toast';
import ConfirmDialog from 'primevue/confirmdialog';
import { useDarkMode } from '@/composables/useDarkMode';

const { initDarkMode } = useDarkMode();

onMounted(() => {
  initDarkMode();
});
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>
