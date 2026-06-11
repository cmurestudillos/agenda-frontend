<template>
  <Dialog
    v-model:visible="dialogVisible"
    :header="esEdicion ? 'Editar Contacto' : 'Nuevo Contacto'"
    :modal="true"
    :closable="true"
    :style="{ width: '500px' }"
    @hide="cerrarDialog">
    <div class="dialog-content">
      <div class="field">
        <label for="nombre">Nombre *</label>
        <InputText
          id="nombre"
          v-model="form.nombre"
          :class="{ 'p-invalid': errors.nombre }"
          placeholder="Nombre del contacto"
          class="w-full" />
        <small v-if="errors.nombre" class="p-error">{{ errors.nombre }}</small>
      </div>

      <div class="field">
        <label for="telefono">Teléfono *</label>
        <InputText
          id="telefono"
          v-model="form.telefono"
          :class="{ 'p-invalid': errors.telefono }"
          placeholder="Número de teléfono"
          class="w-full" />
        <small v-if="errors.telefono" class="p-error">{{ errors.telefono }}</small>
      </div>

      <div class="field">
        <label for="email">Email</label>
        <InputText
          id="email"
          v-model="form.email"
          :class="{ 'p-invalid': errors.email }"
          placeholder="correo@ejemplo.com"
          class="w-full"
          type="email" />
        <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
      </div>

      <div class="field">
        <label for="notas">Notas</label>
        <Textarea id="notas" v-model="form.notas" placeholder="Notas adicionales" rows="3" class="w-full" />
      </div>

      <div class="field-checkbox">
        <Checkbox v-model="form.favorito" :binary="true" input-id="favorito" />
        <label for="favorito">Marcar como favorito</label>
      </div>
    </div>

    <template #footer>
      <Button label="Cancelar" icon="pi pi-times" text @click="cerrarDialog" />
      <Button :label="esEdicion ? 'Actualizar' : 'Guardar'" icon="pi pi-check" :loading="loading" @click="guardar" />
    </template>
  </Dialog>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  contacto: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:visible', 'guardar']);

const dialogVisible = computed({
  get: () => props.visible,
  set: value => emit('update:visible', value),
});

const esEdicion = computed(() => !!props.contacto);

const form = ref({
  nombre: '',
  telefono: '',
  email: '',
  notas: '',
  favorito: false,
});

const errors = ref({});

// CORRECCIÓN: Declarar resetForm ANTES de usarla en el watch
const resetForm = () => {
  form.value = {
    nombre: '',
    telefono: '',
    email: '',
    notas: '',
    favorito: false,
  };
  errors.value = {};
};

// Ahora sí podemos usar resetForm en el watch
watch(
  () => props.contacto,
  nuevoContacto => {
    if (nuevoContacto) {
      form.value = {
        nombre: nuevoContacto.nombre || '',
        telefono: nuevoContacto.telefono || '',
        email: nuevoContacto.email || '',
        notas: nuevoContacto.notas || '',
        favorito: nuevoContacto.favorito || false,
      };
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const validarFormulario = () => {
  errors.value = {};
  let valido = true;

  if (!form.value.nombre || form.value.nombre.trim() === '') {
    errors.value.nombre = 'El nombre es obligatorio';
    valido = false;
  } else if (form.value.nombre.length < 2) {
    errors.value.nombre = 'El nombre debe tener al menos 2 caracteres';
    valido = false;
  }

  if (!form.value.telefono || form.value.telefono.trim() === '') {
    errors.value.telefono = 'El teléfono es obligatorio';
    valido = false;
  } else if (!/^[0-9]+$/.test(form.value.telefono)) {
    errors.value.telefono = 'El teléfono solo puede contener números';
    valido = false;
  } else if (form.value.telefono.length < 6) {
    errors.value.telefono = 'El teléfono debe tener al menos 6 dígitos';
    valido = false;
  }

  if (form.value.email && !/^\S+@\S+\.\S+$/.test(form.value.email)) {
    errors.value.email = 'El email no es válido';
    valido = false;
  }

  return valido;
};

const guardar = () => {
  if (validarFormulario()) {
    emit('guardar', { ...form.value });
  }
};

const cerrarDialog = () => {
  resetForm();
  dialogVisible.value = false;
};
</script>

<style scoped lang="scss">
.dialog-content {
  padding: 1rem 0;
}

.field {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #334155;
  }

  .p-invalid {
    border-color: #ef4444;
  }

  .p-error {
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: block;
  }
}

.field-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;

  label {
    margin: 0;
    cursor: pointer;
  }
}

.w-full {
  width: 100%;
}
</style>
