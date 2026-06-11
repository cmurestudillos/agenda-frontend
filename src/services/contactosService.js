import api from './api';

const contactosService = {
  // Obtener todos los contactos
  async obtenerContactos(params = {}) {
    const response = await api.get('/contactos', { params });
    return response.data;
  },

  // Obtener un contacto por ID
  async obtenerContactoPorId(id) {
    const response = await api.get(`/contactos/${id}`);
    return response.data;
  },

  // Crear nuevo contacto
  async crearContacto(datos) {
    const response = await api.post('/contactos', datos);
    return response.data;
  },

  // Actualizar contacto
  async actualizarContacto(id, datos) {
    const response = await api.put(`/contactos/${id}`, datos);
    return response.data;
  },

  // Eliminar contacto
  async eliminarContacto(id) {
    const response = await api.delete(`/contactos/${id}`);
    return response.data;
  },

  // Alternar favorito
  async alternarFavorito(id) {
    const response = await api.patch(`/contactos/${id}/favorito`);
    return response.data;
  },

  // Obtener estadísticas
  async obtenerEstadisticas() {
    const response = await api.get('/contactos/stats');
    return response.data;
  },

  // Eliminar todos los contactos
  async eliminarTodos() {
    const response = await api.delete('/contactos');
    return response.data;
  },
};

export default contactosService;
