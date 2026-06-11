import api from './api';

const authService = {
  // Registrar nuevo usuario
  async registro(datos) {
    const response = await api.post('/auth/registro', datos);
    if (response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.usuario));
    }
    return response.data;
  },

  // Iniciar sesión
  async login(credenciales) {
    const response = await api.post('/auth/login', credenciales);
    if (response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.usuario));
    }
    return response.data;
  },

  // Cerrar sesión
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Obtener usuario actual
  async obtenerUsuarioActual() {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Actualizar perfil
  async actualizarPerfil(datos) {
    const response = await api.put('/auth/perfil', datos);
    if (response.data.data) {
      localStorage.setItem('user', JSON.stringify(response.data.data));
    }
    return response.data;
  },

  // Verificar si hay sesión activa
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  // Obtener usuario desde localStorage
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Obtener token
  getToken() {
    return localStorage.getItem('token');
  },
};

export default authService;
