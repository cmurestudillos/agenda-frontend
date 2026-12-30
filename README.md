# 🎨 Agenda - Frontend

Aplicación web moderna para gestión de contactos construida con Vue 3, PrimeVue y Vite.

🌐 **Demo en producción:** https://agenda-personal-app.vercel.app (API: https://agenda-service-omega.vercel.app/api)

## 🚀 Características

- ✅ Interfaz moderna y responsive con PrimeVue
- ✅ Autenticación de usuarios (Login/Registro)
- ✅ CRUD completo de contactos
- ✅ Búsqueda en tiempo real
- ✅ Filtrado por favoritos
- ✅ Gestión de perfil de usuario
- ✅ Notificaciones toast
- ✅ Confirmación de acciones críticas
- ✅ Validación de formularios en tiempo real
- ✅ Estado global con Pinia
- ✅ Rutas protegidas con Vue Router
- ✅ Diseño responsive (mobile-first)
- ✅ Animaciones suaves
- ✅ Avatares generados automáticamente

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v20.19 o superior)
- [pnpm](https://pnpm.io/) (v11 o superior)
- Backend de la aplicación corriendo en `http://localhost:5000`, o usar la API en producción (https://agenda-service-omega.vercel.app/api)

## 🛠️ Instalación

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del frontend (puedes copiar `env.example`):
```env
VITE_API_URL=http://localhost:5000/api
```

**Para producción** (en Vercel, Project Settings → Environment Variables; `.env` no se sube a git):
```env
VITE_API_URL=https://agenda-service-omega.vercel.app/api
```

### 4. Iniciar servidor de desarrollo
```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

### 5. Construir para producción
```bash
pnpm build
```

Los archivos optimizados se generarán en la carpeta `dist/`

### 6. Previsualizar build de producción
```bash
pnpm preview
```

## 📁 Estructura del Proyecto
```
agenda-frontend/
├── public/                      # Archivos estáticos públicos
├── src/
│   ├── assets/                  # Recursos (imágenes, iconos)
│   ├── components/              # Componentes Vue reutilizables
│   │   ├── AppNavbar.vue       # Barra de navegación
│   │   ├── AuthLayout.vue      # Layout split-screen para Login/Registro
│   │   ├── CardContacto.vue    # Tarjeta de contacto
│   │   └── DialogContacto.vue  # Modal crear/editar contacto
│   ├── composables/            # Composables de Vue
│   │   └── useDarkMode.js      # Gestión del modo oscuro
│   ├── router/                 # Configuración de Vue Router
│   │   └── index.js            # Rutas de la aplicación
│   ├── services/               # Servicios de API
│   │   ├── api.js              # Configuración de Axios
│   │   ├── authService.js      # Servicio de autenticación
│   │   └── contactosService.js # Servicio de contactos
│   ├── stores/                 # Stores de Pinia
│   │   ├── authStore.js        # Estado de autenticación
│   │   └── contactosStore.js   # Estado de contactos
│   ├── styles/                 # Estilos globales
│   │   └── main.scss           # Estilos principales
│   ├── views/                  # Vistas/Páginas
│   │   ├── HomeView.vue        # Página principal (lista contactos)
│   │   ├── LoginView.vue       # Página de login
│   │   ├── RegistroView.vue    # Página de registro
│   │   ├── PerfilView.vue      # Página de perfil
│   │   └── NotFoundView.vue    # Página 404
│   ├── App.vue                 # Componente raíz
│   └── main.js                 # Punto de entrada
├── .env                        # Variables de entorno (no subir a git)
├── .gitignore                  # Archivos ignorados por git
├── eslint.config.js            # Configuración de ESLint (flat config)
├── index.html                  # HTML principal
├── package.json                # Dependencias y scripts
├── vite.config.js              # Configuración de Vite
└── README.md                   # Documentación
```

## 🎯 Rutas de la Aplicación

| Ruta | Componente | Descripción | Requiere Auth |
|------|------------|-------------|---------------|
| `/` | HomeView | Lista de contactos | Sí |
| `/login` | LoginView | Inicio de sesión | No |
| `/registro` | RegistroView | Registro de usuario | No |
| `/perfil` | PerfilView | Perfil de usuario | Sí |
| `*` | NotFoundView | Página 404 | No |

## 📱 Responsive Design

La aplicación está optimizada para todos los dispositivos:

- 📱 **Mobile:** < 768px (1 columna)
- 📱 **Tablet:** 768px - 1024px (2-3 columnas)
- 🖥️ **Desktop:** > 1024px (4 columnas)

## 🔒 Autenticación

### Flujo de Autenticación

1. Usuario se registra o inicia sesión
2. Backend retorna un token JWT
3. Token se guarda en `localStorage`
4. Token se envía en cada petición a través del header `Authorization`
5. Router protege rutas que requieren autenticación
6. Si el token expira o es inválido, usuario es redirigido a `/login`

## 🧪 Testing

### Flujo de Usuario Completo

1. **Registro:**
   - Ir a `/registro`
   - Completar formulario
   - Verificar que se crea la cuenta y se redirige a `/`

2. **Login:**
   - Ir a `/login`
   - Ingresar credenciales
   - Verificar que se inicia sesión y se redirige a `/`

3. **Crear Contacto:**
   - Click en "Nuevo Contacto"
   - Completar formulario
   - Verificar que aparece en la lista

4. **Editar Contacto:**
   - Click en "Editar" en una tarjeta
   - Modificar datos
   - Verificar cambios

5. **Eliminar Contacto:**
   - Click en "Eliminar"
   - Confirmar
   - Verificar que desaparece

6. **Búsqueda:**
   - Escribir en el buscador
   - Verificar filtrado en tiempo real

7. **Favoritos:**
   - Marcar contactos como favoritos
   - Filtrar solo favoritos
   - Verificar que funciona

### GitHub Pages
```bash
# Añadir base en vite.config.js
export default defineConfig({
  base: '/nombre-repositorio/',
  // ...
})

# Build
pnpm build

# Desplegar (usando gh-pages)
pnpm add -g gh-pages
gh-pages -d dist
```

## 🐛 Solución de Problemas

### Error: Cannot connect to API

Verifica que:
1. El backend está corriendo en `http://localhost:5000`
2. La variable `VITE_API_URL` en `.env` es correcta
3. CORS está configurado correctamente en el backend

### Error: PrimeVue theme not loading
```bash
# Reinstalar dependencias
rm -rf node_modules
pnpm install
```

### Error: 401 Unauthorized

El token ha expirado o es inválido. Cierra sesión e inicia sesión nuevamente.

### Error en producción: Rutas 404

Configura el servidor para redirigir todas las rutas a `index.html`:

**Vercel** (`vercel.json`):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## 📦 Dependencias Principales

### Producción
- **vue:** Framework JavaScript progresivo
- **vue-router:** Router oficial de Vue
- **pinia:** Store de estado (Vuex siguiente generación)
- **primevue:** Biblioteca de componentes UI
- **@primeuix/themes:** Temas de PrimeVue (preset Aura)
- **primeicons:** Iconos de PrimeVue
- **axios:** Cliente HTTP

### Desarrollo
- **vite:** Build tool y dev server (motor Rolldown)
- **@vitejs/plugin-vue:** Plugin de Vue para Vite
- **sass:** Preprocesador CSS
- **eslint / eslint-plugin-vue:** Linter y reglas específicas de Vue
- **prettier:** Formateador de código

## ✅ Calidad de código

```bash
# Revisar errores de lint
pnpm lint

# Corregir automáticamente lo que sea posible
pnpm lint:fix

# Formatear el código con Prettier
pnpm format
```

## 🎓 Recursos de Aprendizaje

- [Vue 3 Documentation](https://vuejs.org/)
- [PrimeVue Documentation](https://primevue.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)

## 📄 Licencia

MIT

## 👤 Autor

**Carlos** - Full Stack Developer

- GitHub: [@tu-usuario](https://github.com/cmurestudillos)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes problemas o preguntas, abre un [issue](https://github.com/cmurestudillos/agenda-frontend/issues) en GitHub.

---

⭐ Si te gusta este proyecto, dale una estrella en GitHub!