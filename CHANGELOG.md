# Changelog

## 2026-12-30

### Añadido

- Formulario de cambio de contraseña en el perfil.
- CSP y otras cabeceras de seguridad en `vercel.json`.
- `env.example`.

### Cambiado

- Cambiar el email pide la contraseña actual.
- Las contraseñas nuevas deben tener al menos 10 caracteres y ocupar 72 bytes como máximo.
- `.env` deja de versionarse. `VITE_API_URL` se define en Vercel.
- El servidor de desarrollo solo escucha en localhost.

### Corregido

- Una contraseña incorrecta en el login muestra el error sin recargar la página.
- El 401 de un cierre de sesión con el token caducado ya no borra una sesión recién iniciada.
- Si se pierde la conexión al cambiar la contraseña, se avisa de que el cambio puede haberse guardado.
