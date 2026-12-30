<template>
  <div class="perfil-view">
    <AppNavbar />

    <div class="container">
      <Card class="perfil-card">
        <template #header>
          <div class="perfil-header">
            <Avatar :image="userAvatar" :label="userName.charAt(0)" size="xlarge" shape="circle" />
            <h1>{{ userName }}</h1>
            <p class="user-email">{{ userEmail }}</p>
          </div>
        </template>

        <template #content>
          <form @submit.prevent="actualizarPerfil">
            <div class="field">
              <label for="nombre">Nombre</label>
              <InputText
                id="nombre"
                v-model="form.nombre"
                placeholder="Tu nombre"
                class="w-full"
                :class="{ 'p-invalid': errors.nombre }" />
              <small v-if="errors.nombre" class="p-error">{{ errors.nombre }}</small>
            </div>

            <div class="field">
              <label for="email">Email</label>
              <InputText
                id="email"
                v-model="form.email"
                type="email"
                placeholder="tu@email.com"
                class="w-full"
                :class="{ 'p-invalid': errors.email }" />
              <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
            </div>

            <div v-if="emailCambiado" class="field">
              <label for="passwordActual">Contraseña actual</label>
              <InputText
                id="passwordActual"
                v-model="form.passwordActual"
                type="password"
                autocomplete="current-password"
                placeholder="Necesaria para cambiar el email"
                class="w-full"
                :class="{ 'p-invalid': errors.passwordActual }" />
              <small v-if="errors.passwordActual" class="p-error">{{ errors.passwordActual }}</small>
            </div>

            <div class="form-actions">
              <Button label="Volver" icon="pi pi-arrow-left" outlined @click="router.push('/')" />
              <Button type="submit" label="Actualizar" icon="pi pi-check" :loading="loading" />
            </div>
          </form>

          <form class="password-form" @submit.prevent="cambiarPassword">
            <h2>Cambiar contraseña</h2>

            <div class="field">
              <label for="actual">Contraseña actual</label>
              <InputText
                id="actual"
                v-model="formPassword.actual"
                type="password"
                autocomplete="current-password"
                class="w-full"
                :class="{ 'p-invalid': errorsPassword.actual }" />
              <small v-if="errorsPassword.actual" class="p-error">{{ errorsPassword.actual }}</small>
            </div>

            <div class="field">
              <label for="nueva">Contraseña nueva (mínimo 10 caracteres)</label>
              <InputText
                id="nueva"
                v-model="formPassword.nueva"
                type="password"
                autocomplete="new-password"
                class="w-full"
                :class="{ 'p-invalid': errorsPassword.nueva }" />
              <small v-if="errorsPassword.nueva" class="p-error">{{ errorsPassword.nueva }}</small>
            </div>

            <div class="field">
              <label for="repetida">Repite la contraseña nueva</label>
              <InputText
                id="repetida"
                v-model="formPassword.repetida"
                type="password"
                autocomplete="new-password"
                class="w-full"
                :class="{ 'p-invalid': errorsPassword.repetida }" />
              <small v-if="errorsPassword.repetida" class="p-error">{{ errorsPassword.repetida }}</small>
            </div>

            <div class="form-actions">
              <Button type="submit" label="Cambiar contraseña" icon="pi pi-lock" :loading="loadingPassword" />
            </div>
          </form>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import { useAuthStore } from '@/stores/authStore';
import { errorPasswordNueva } from '@/utils/password';
import AppNavbar from '@/components/AppNavbar.vue';
import Card from 'primevue/card';
import Avatar from 'primevue/avatar';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';

const router = useRouter();
const toast = useToast();
const authStore = useAuthStore();

const form = ref({
  nombre: '',
  email: '',
  passwordActual: '',
});

const errors = ref({});
const loading = ref(false);

const formPassword = ref({ actual: '', nueva: '', repetida: '' });
const errorsPassword = ref({});
const loadingPassword = ref(false);

const userName = computed(() => authStore.userName);
const userEmail = computed(() => authStore.userEmail);
const userAvatar = computed(() => authStore.userAvatar);
const emailCambiado = computed(() => form.value.email.trim().toLowerCase() !== userEmail.value.toLowerCase());

onMounted(() => {
  form.value.nombre = authStore.userName;
  form.value.email = authStore.userEmail;
});

const validarFormulario = () => {
  errors.value = {};
  let valido = true;

  if (!form.value.nombre || form.value.nombre.trim() === '') {
    errors.value.nombre = 'El nombre es obligatorio';
    valido = false;
  }

  if (!form.value.email) {
    errors.value.email = 'El email es obligatorio';
    valido = false;
  } else if (!/^\S+@\S+\.\S+$/.test(form.value.email)) {
    errors.value.email = 'Email no válido';
    valido = false;
  }

  if (emailCambiado.value && !form.value.passwordActual) {
    errors.value.passwordActual = 'Introduce tu contraseña actual para cambiar el email';
    valido = false;
  }

  return valido;
};

const actualizarPerfil = async () => {
  if (!validarFormulario()) return;

  loading.value = true;
  try {
    const { nombre, email, passwordActual } = form.value;
    await authStore.actualizarPerfil(emailCambiado.value ? { nombre, email, passwordActual } : { nombre });
    form.value.email = authStore.userEmail;
    form.value.passwordActual = '';
    toast.add({
      severity: 'success',
      summary: 'Éxito',
      detail: 'Perfil actualizado correctamente',
      life: 3000,
    });
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.error || 'Error al actualizar perfil',
      life: 4000,
    });
  } finally {
    loading.value = false;
  }
};

const cambiarPassword = async () => {
  const { actual, nueva, repetida } = formPassword.value;
  errorsPassword.value = {
    actual: actual ? '' : 'Introduce tu contraseña actual',
    nueva: errorPasswordNueva(nueva),
    repetida: nueva === repetida ? '' : 'Las contraseñas no coinciden',
  };
  if (Object.values(errorsPassword.value).some(Boolean)) return;

  loadingPassword.value = true;
  try {
    await authStore.cambiarPassword({ passwordActual: actual, passwordNueva: nueva });
    formPassword.value = { actual: '', nueva: '', repetida: '' };
    toast.add({
      severity: 'success',
      summary: 'Éxito',
      detail: 'Contraseña actualizada. Se han cerrado las demás sesiones',
      life: 3000,
    });
  } catch (error) {
    // Sin respuesta no se sabe si el servidor llegó a guardar el cambio
    const sinRespuesta = !error.response;
    toast.add({
      severity: sinRespuesta ? 'warn' : 'error',
      summary: sinRespuesta ? 'Sin confirmación' : 'Error',
      detail: sinRespuesta
        ? 'Puede que la contraseña se haya cambiado. Si se cierra la sesión, entra con la nueva y, si no funciona, con la anterior'
        : error.response.data?.error || 'Error al cambiar la contraseña',
      life: sinRespuesta ? 12000 : 4000,
    });
  } finally {
    loadingPassword.value = false;
  }
};
</script>

<style scoped lang="scss">
.perfil-view {
  min-height: 100vh;
  background-color: var(--app-bg);
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.perfil-card {
  animation: fadeIn 0.5s ease;
}

.perfil-header {
  text-align: center;
  padding: 2rem;
  background: var(--gradient-brand);
  color: white;

  h1 {
    margin: 1rem 0 0.5rem;
    font-size: 1.75rem;
  }

  .user-email {
    opacity: 0.9;
    font-size: 0.95rem;
  }
}

.field {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--text-primary);
  }

  .p-invalid {
    border-color: var(--danger-color);
  }

  .p-error {
    color: var(--danger-color);
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: block;
  }
}

.password-form {
  margin-top: 2.5rem;

  h2 {
    margin-bottom: 1.5rem;
    font-size: 1.25rem;
    color: var(--text-primary);
  }
}

.w-full {
  width: 100%;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }

  .form-actions {
    flex-direction: column-reverse;

    button {
      width: 100%;
    }
  }
}
</style>
