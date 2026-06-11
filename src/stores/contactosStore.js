import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import contactosService from '@/services/contactosService';

export const useContactosStore = defineStore('contactos', () => {
  // State
  const contactos = ref([]);
  const contactoActual = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const busqueda = ref('');
  const mostrarFavoritos = ref(false);

  // Getters
  const contactosFiltrados = computed(() => {
    let resultado = contactos.value;

    if (mostrarFavoritos.value) {
      resultado = resultado.filter(c => c.favorito);
    }

    if (busqueda.value) {
      const searchLower = busqueda.value.toLowerCase();
      resultado = resultado.filter(
        c =>
          c.nombre.toLowerCase().includes(searchLower) ||
          c.telefono.includes(searchLower) ||
          (c.email && c.email.toLowerCase().includes(searchLower))
      );
    }

    return resultado;
  });

  const totalContactos = computed(() => contactos.value.length);
  const totalFavoritos = computed(() => contactos.value.filter(c => c.favorito).length);

  // Actions
  /**
   *
   * @param params
   */
  async function cargarContactos(params = {}) {
    loading.value = true;
    error.value = null;
    try {
      const response = await contactosService.obtenerContactos(params);
      contactos.value = response.data;
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al cargar contactos';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param datos
   */
  async function crearContacto(datos) {
    loading.value = true;
    error.value = null;
    try {
      const response = await contactosService.crearContacto(datos);
      contactos.value.unshift(response.data);
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al crear contacto';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param id
   * @param datos
   */
  async function actualizarContacto(id, datos) {
    loading.value = true;
    error.value = null;
    try {
      const response = await contactosService.actualizarContacto(id, datos);
      const index = contactos.value.findIndex(c => c._id === id);
      if (index !== -1) {
        contactos.value[index] = response.data;
      }
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al actualizar contacto';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param id
   */
  async function eliminarContacto(id) {
    loading.value = true;
    error.value = null;
    try {
      await contactosService.eliminarContacto(id);
      contactos.value = contactos.value.filter(c => c._id !== id);
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al eliminar contacto';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  /**
   *
   * @param id
   */
  async function alternarFavorito(id) {
    try {
      const response = await contactosService.alternarFavorito(id);
      const index = contactos.value.findIndex(c => c._id === id);
      if (index !== -1) {
        contactos.value[index] = response.data;
      }
      return response;
    } catch (err) {
      error.value = err.response?.data?.error || 'Error al cambiar favorito';
      throw err;
    }
  }

  /**
   *
   * @param texto
   */
  function setBusqueda(texto) {
    busqueda.value = texto;
  }

  /**
   *
   */
  function toggleFavoritos() {
    mostrarFavoritos.value = !mostrarFavoritos.value;
  }

  /**
   *
   */
  function limpiarError() {
    error.value = null;
  }

  return {
    // State
    contactos,
    contactoActual,
    loading,
    error,
    busqueda,
    mostrarFavoritos,
    // Getters
    contactosFiltrados,
    totalContactos,
    totalFavoritos,
    // Actions
    cargarContactos,
    crearContacto,
    actualizarContacto,
    eliminarContacto,
    alternarFavorito,
    setBusqueda,
    toggleFavoritos,
    limpiarError,
  };
});
