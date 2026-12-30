/**
 * Comprueba una contraseña nueva con las mismas reglas que la API
 * @param {string} password - Contraseña a comprobar
 * @returns {string} Mensaje de error, o cadena vacía si es válida
 */
export const errorPasswordNueva = password => {
  if (!password) return 'La contraseña es obligatoria';
  if (password.length < 10) return 'La contraseña debe tener al menos 10 caracteres';
  if (new TextEncoder().encode(password).length > 72) return 'La contraseña es demasiado larga';
  return '';
};
