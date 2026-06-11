<template>
  <AuthLayout>
    <div class="auth-form">
      <div class="auth-form-header">
        <h1>Bienvenido de nuevo</h1>
        <p>Inicia sesión para continuar</p>
      </div>

      <form @submit.prevent="handleLogin">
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

        <div class="field">
          <label for="password">Contraseña</label>
          <Password
            id="password"
            v-model="form.password"
            placeholder="••••••••"
            :feedback="false"
            toggle-mask
            class="w-full"
            :class="{ 'p-invalid': errors.password }" />
          <small v-if="errors.password" class="p-error">{{ errors.password }}</small>
        </div>

        <Button type="submit" label="Iniciar Sesión" icon="pi pi-sign-in" class="w-full mt-3" :loading="loading" />
      </form>

      <div class="auth-form-footer">
        <p>¿No tienes cuenta?</p>
        <Button label="Regístrate aquí" link @click="router.push('/registro')" />
      </div>
    </div>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import { useAuthStore } from '@/stores/authStore';
import AuthLayout from '@/components/AuthLayout.vue';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';

const router = useRouter();
const toast = useToast();
const authStore = useAuthStore();

const form = ref({
  email: '',
  password: '',
});

const errors = ref({});
const loading = ref(false);

const validarFormulario = () => {
  errors.value = {};
  let valido = true;

  if (!form.value.email) {
    errors.value.email = 'El email es obligatorio';
    valido = false;
  } else if (!/^\S+@\S+\.\S+$/.test(form.value.email)) {
    errors.value.email = 'Email no válido';
    valido = false;
  }

  if (!form.value.password) {
    errors.value.password = 'La contraseña es obligatoria';
    valido = false;
  }

  return valido;
};

const handleLogin = async () => {
  if (!validarFormulario()) return;

  loading.value = true;
  try {
    await authStore.login(form.value);
    toast.add({
      severity: 'success',
      summary: 'Éxito',
      detail: 'Sesión iniciada correctamente',
      life: 3000,
    });
    router.push('/');
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.error || 'Error al iniciar sesión',
      life: 4000,
    });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped lang="scss">
.auth-form-header {
  margin-bottom: 2rem;

  h1 {
    font-size: 1.875rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
  }

  p {
    color: var(--text-secondary);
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

.w-full {
  width: 100%;

  :deep(.p-password-input) {
    width: 100%;
  }
}

.mt-3 {
  margin-top: 1.5rem;
}

.auth-form-footer {
  text-align: center;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);

  p {
    color: var(--text-secondary);
    margin-bottom: 0.5rem;
  }
}
</style>
