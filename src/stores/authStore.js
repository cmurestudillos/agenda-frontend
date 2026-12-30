import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import authService from '@/services/authService';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(authService.getUser());
  const token = ref(authService.getToken());
  const loading = ref(false);
  const error = ref(null);

  // Getters
  const isAuthenticated = computed(() => !!token.value);
  const userName = computed(() => user.value?.nombre || '');
  const userEmail = computed(() => user.value?.email || '');
  const userAvatar = computed(() => user.value?.avatar || '');

  // Actions
  /**
   *
   * @param credenciales
   */
  async function login(credenciales) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.login(credenciales);
      user.value = response.data.usuario;
      token.value = response.data.token;
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al iniciar sesión';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param datos
   */
  async function registro(datos) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.registro(datos);
      user.value = response.data.usuario;
      token.value = response.data.token;
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al registrarse';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   */
  function logout() {
    authService.logout();
    user.value = null;
    token.value = null;
  }

  /**
   *
   * @param datos
   */
  async function actualizarPerfil(datos) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.actualizarPerfil(datos);
      user.value = response.data;
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al actualizar perfil';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param datos
   */
  async function cambiarPassword(datos) {
    const response = await authService.cambiarPassword(datos);
    token.value = response.data.token;
    return response;
  }

  return {
    // State
    user,
    token,
    loading,
    error,
    // Getters
    isAuthenticated,
    userName,
    userEmail,
    userAvatar,
    // Actions
    login,
    registro,
    logout,
    actualizarPerfil,
    cambiarPassword,
  };
});
