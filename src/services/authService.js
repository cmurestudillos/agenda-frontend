import api from './api';

// Cierre de sesión en curso en el servidor
let logoutPendiente = Promise.resolve();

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
    // El logout invalida todos los tokens emitidos: si terminase después del login,
    // también invalidaría el nuevo
    await logoutPendiente;
    const response = await api.post('/auth/login', credenciales);
    if (response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.usuario));
    }
    return response.data;
  },

  // Cerrar sesión
  logout() {
    const token = localStorage.getItem('token');
    if (token) {
      // Invalida el token en el servidor; la sesión local se cierra aunque falle
      logoutPendiente = api
        .post('/auth/logout', null, { headers: { Authorization: `Bearer ${token}` }, timeout: 5000 })
        .catch(() => {});
    }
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

  // Cambiar contraseña: el servidor invalida los tokens anteriores y devuelve uno nuevo
  async cambiarPassword(datos) {
    const response = await api.put('/auth/password', datos);
    localStorage.setItem('token', response.data.data.token);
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
