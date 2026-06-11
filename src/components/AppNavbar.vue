<template>
  <nav class="navbar">
    <div class="navbar-container">
      <router-link to="/" class="navbar-brand">
        <span class="brand-logo">
          <i class="pi pi-address-book"></i>
        </span>
        <span class="brand-text">
          <span class="navbar-title">Agenda</span>
          <span class="navbar-tagline">Gestión de contactos</span>
        </span>
      </router-link>

      <div class="navbar-menu">
        <Button
          v-tooltip.bottom="isDark ? 'Modo claro' : 'Modo oscuro'"
          :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
          text
          rounded
          class="theme-toggle"
          aria-label="Cambiar tema"
          @click="toggleDarkMode" />

        <button
          v-if="isAuthenticated"
          class="navbar-user"
          aria-haspopup="true"
          aria-controls="overlay_menu"
          @click="toggleMenu">
          <Avatar
            :image="userAvatar"
            :label="!userAvatar ? userInitial : undefined"
            shape="circle"
            class="navbar-avatar" />
          <span class="navbar-username">{{ userName }}</span>
          <i class="pi pi-angle-down"></i>
        </button>
        <Menu ref="menu" :model="menuItems" :popup="true" />
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useDarkMode } from '@/composables/useDarkMode';
import Button from 'primevue/button';
import Menu from 'primevue/menu';
import Avatar from 'primevue/avatar';

const router = useRouter();
const authStore = useAuthStore();
const { isDark, toggleDarkMode } = useDarkMode();
const menu = ref();

const isAuthenticated = computed(() => authStore.isAuthenticated);
const userName = computed(() => authStore.userName);
const userAvatar = computed(() => authStore.userAvatar);
const userInitial = computed(() => userName.value.charAt(0).toUpperCase());

const toggleMenu = event => {
  menu.value.toggle(event);
};

const menuItems = computed(() => [
  {
    label: 'Mi Perfil',
    icon: 'pi pi-user',
    command: () => router.push('/perfil'),
  },
  {
    separator: true,
  },
  {
    label: 'Cerrar Sesión',
    icon: 'pi pi-sign-out',
    command: () => {
      authStore.logout();
      router.push('/login');
    },
  },
]);
</script>

<style scoped lang="scss">
.navbar {
  background-color: var(--surface-color);
  border-bottom: 1px solid var(--border-color);
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.875rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
}

.brand-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--border-radius);
  background: var(--gradient-brand);
  color: white;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.navbar-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.navbar-tagline {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.theme-toggle {
  color: var(--text-secondary) !important;
}

.navbar-user {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.375rem 0.75rem;
  border-radius: var(--border-radius);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 500;
  transition: var(--transition);

  &:hover {
    background-color: var(--app-bg);
  }

  i {
    color: var(--text-secondary);
    font-size: 0.8rem;
  }
}

.navbar-avatar {
  background: var(--gradient-brand);
  color: white;
  font-weight: 600;
}

@media (max-width: 768px) {
  .navbar-container {
    padding: 0.75rem 1rem;
  }

  .navbar-tagline {
    display: none;
  }

  .navbar-username {
    display: none;
  }
}
</style>
