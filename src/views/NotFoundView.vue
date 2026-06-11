<template>
  <div class="not-found">
    <div class="not-found-content">
      <span class="not-found-icon"><i class="pi pi-address-book"></i></span>
      <h1>404</h1>
      <h2>Página no encontrada</h2>
      <p>La página que buscas no existe o ha sido movida.</p>
      <Button label="Volver al inicio" icon="pi pi-home" @click="router.push('/')" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import Button from 'primevue/button';

const router = useRouter();
</script>

<style scoped lang="scss">
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-brand);
  padding: 2rem;
}

.not-found-content {
  text-align: center;
  color: white;

  h1 {
    font-size: 8rem;
    font-weight: 800;
    margin: 0;
    line-height: 1;
  }

  h2 {
    font-size: 2rem;
    margin: 1rem 0;
  }

  p {
    font-size: 1.1rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }
}

.not-found-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: var(--border-radius);
  background: rgba(255, 255, 255, 0.15);
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
}
</style>
