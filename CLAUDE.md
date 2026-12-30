# Agenda — Frontend

SPA con Vue 3, Pinia, PrimeVue y Vite. La API es un repositorio aparte: `../agenda-backend`.

## Comandos

- `pnpm dev`: http://localhost:5173
- `pnpm build`
- `pnpm lint`

No hay tests automatizados.

## Despliegue

- Vercel no está vinculado a Git: fusionar en `master` no despliega. Se publica con `vercel --prod` desde esta carpeta.
- Si cambia el contrato de la API, se despliega antes el backend.
- `VITE_API_URL` se incluye en el bundle al compilar: si cambia, hay que volver a desplegar. En producción se define en Vercel; `.env` no se versiona.
- Si la app necesita un dominio externo nuevo (API, fuentes o imágenes), hay que añadirlo a la CSP de `vercel.json` o el navegador lo bloqueará.

## Trampas

- El interceptor de `src/services/api.js` cierra la sesión con un 401, salvo en `/auth/login` y cuando el token enviado ya no es el guardado.
- El login espera a que termine el logout en curso, porque el logout invalida todos los tokens emitidos.
- Las reglas de contraseña están en `src/utils/password.js` y deben coincidir con las de la API.
- Los estilos usan variables CSS (`--app-bg`, `--text-primary`...) para funcionar también en modo oscuro.
