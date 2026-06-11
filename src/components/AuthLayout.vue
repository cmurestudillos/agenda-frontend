<template>
  <div class="auth-layout">
    <div class="auth-brand">
      <div class="auth-brand-content">
        <div class="brand-logo-row">
          <span class="brand-logo">
            <i class="pi pi-address-book"></i>
          </span>
          <span class="brand-name">Agenda</span>
        </div>

        <h2>Organiza tus contactos desde cualquier lugar</h2>
        <p class="brand-subtitle">Una agenda personal sencilla, rápida y siempre contigo.</p>

        <ul class="feature-list">
          <li v-for="feature in features" :key="feature.text">
            <span class="feature-icon"><i :class="feature.icon"></i></span>
            <span>{{ feature.text }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="auth-form-panel">
      <div class="auth-form-wrapper">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
const features = [
  { icon: 'pi pi-users', text: 'Centraliza todos tus contactos en un solo lugar' },
  { icon: 'pi pi-star', text: 'Marca favoritos para encontrarlos al instante' },
  { icon: 'pi pi-search', text: 'Busca y filtra contactos en tiempo real' },
  { icon: 'pi pi-shield', text: 'Tus datos protegidos con autenticación JWT' },
];
</script>

<style scoped lang="scss">
.auth-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.auth-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-brand);
  color: white;
  padding: 3rem;
}

.auth-brand-content {
  max-width: 420px;
  animation: fadeIn 0.6s ease;
}

.brand-logo-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
}

.brand-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--border-radius);
  background: rgba(255, 255, 255, 0.15);
  font-size: 1.4rem;
}

.brand-name {
  font-size: 1.5rem;
  font-weight: 700;
}

.auth-brand-content h2 {
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.25;
  margin-bottom: 1rem;
}

.brand-subtitle {
  font-size: 1rem;
  opacity: 0.85;
  margin-bottom: 2.5rem;
}

.feature-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  li {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    font-size: 0.95rem;
  }
}

.feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  flex-shrink: 0;

  i {
    font-size: 1rem;
  }
}

.auth-form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--app-bg);
  padding: 2rem;
}

.auth-form-wrapper {
  width: 100%;
  max-width: 420px;
  animation: fadeIn 0.6s ease;
}

@media (max-width: 992px) {
  .auth-layout {
    grid-template-columns: 1fr;
  }

  .auth-brand {
    display: none;
  }
}
</style>
