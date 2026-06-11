<template>
  <div class="home-view">
    <AppNavbar />

    <div class="container">
      <!-- Header con búsqueda y acciones -->
      <div class="page-header">
        <div class="header-top">
          <h1>Mis Contactos</h1>
          <Button label="Nuevo Contacto" icon="pi pi-plus" @click="abrirDialogNuevo" />
        </div>

        <div class="header-filters">
          <div class="search-box">
            <IconField icon-position="left">
              <InputIcon class="pi pi-search" />
              <InputText v-model="busqueda" placeholder="Buscar contactos..." class="search-input" />
            </IconField>
          </div>

          <div class="filter-actions">
            <Button
              :label="mostrarFavoritos ? 'Todos' : 'Favoritos'"
              :icon="mostrarFavoritos ? 'pi pi-list' : 'pi pi-star'"
              :outlined="!mostrarFavoritos"
              @click="toggleFavoritos" />
          </div>
        </div>

        <!-- Estadísticas -->
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-icon stat-icon--primary">
              <i class="pi pi-users"></i>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ totalContactos }}</span>
              <span class="stat-label">Contactos totales</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon stat-icon--warning">
              <i class="pi pi-star-fill"></i>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{ totalFavoritos }}</span>
              <span class="stat-label">Favoritos</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid de contactos -->
      <div v-if="loading" class="loading-container">
        <ProgressSpinner />
        <p>Cargando contactos...</p>
      </div>

      <div v-else-if="contactosFiltrados.length === 0" class="empty-state">
        <i class="pi pi-inbox"></i>
        <h3>{{ busqueda ? 'No se encontraron contactos' : 'No tienes contactos' }}</h3>
        <p>{{ busqueda ? 'Intenta con otra búsqueda' : 'Comienza agregando tu primer contacto' }}</p>
        <Button v-if="!busqueda" label="Agregar Contacto" icon="pi pi-plus" @click="abrirDialogNuevo" />
      </div>

      <div v-else class="contactos-grid">
        <CardContacto
          v-for="contacto in contactosFiltrados"
          :key="contacto._id"
          :contacto="contacto"
          @editar="abrirDialogEditar"
          @eliminar="confirmarEliminar"
          @toggle-favorito="toggleFavorito" />
      </div>
    </div>

    <!-- Dialog para crear/editar -->
    <DialogContacto
      v-model:visible="dialogVisible"
      :contacto="contactoEditar"
      :loading="dialogLoading"
      @guardar="guardarContacto" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';
import { useContactosStore } from '@/stores/contactosStore';
import AppNavbar from '@/components/AppNavbar.vue';
import CardContacto from '@/components/CardContacto.vue';
import DialogContacto from '@/components/DialogContacto.vue';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import ProgressSpinner from 'primevue/progressspinner';

const toast = useToast();
const confirm = useConfirm();
const contactosStore = useContactosStore();

const dialogVisible = ref(false);
const dialogLoading = ref(false);
const contactoEditar = ref(null);
const busqueda = ref('');

const loading = computed(() => contactosStore.loading);
const contactosFiltrados = computed(() => contactosStore.contactosFiltrados);
const totalContactos = computed(() => contactosStore.totalContactos);
const totalFavoritos = computed(() => contactosStore.totalFavoritos);
const mostrarFavoritos = computed(() => contactosStore.mostrarFavoritos);

// Cargar contactos al montar
onMounted(async () => {
  try {
    await contactosStore.cargarContactos();
  } catch (_error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error al cargar contactos',
      life: 3000,
    });
  }
});

// Watch para actualizar búsqueda en el store
watch(busqueda, newValue => {
  contactosStore.setBusqueda(newValue);
});

const abrirDialogNuevo = () => {
  contactoEditar.value = null;
  dialogVisible.value = true;
};

const abrirDialogEditar = contacto => {
  contactoEditar.value = contacto;
  dialogVisible.value = true;
};

const guardarContacto = async datos => {
  dialogLoading.value = true;
  try {
    if (contactoEditar.value) {
      // Editar
      await contactosStore.actualizarContacto(contactoEditar.value._id, datos);
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Contacto actualizado correctamente',
        life: 3000,
      });
    } else {
      // Crear
      await contactosStore.crearContacto(datos);
      toast.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Contacto creado correctamente',
        life: 3000,
      });
    }
    dialogVisible.value = false;
    contactoEditar.value = null;
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.error || 'Error al guardar contacto',
      life: 4000,
    });
  } finally {
    dialogLoading.value = false;
  }
};

const confirmarEliminar = id => {
  confirm.require({
    message: '¿Estás seguro que deseas eliminar este contacto?',
    header: 'Confirmar eliminación',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Sí, eliminar',
    rejectLabel: 'Cancelar',
    acceptClass: 'p-button-danger',
    accept: () => eliminarContacto(id),
  });
};

const eliminarContacto = async id => {
  try {
    await contactosStore.eliminarContacto(id);
    toast.add({
      severity: 'success',
      summary: 'Éxito',
      detail: 'Contacto eliminado correctamente',
      life: 3000,
    });
  } catch (_error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error al eliminar contacto',
      life: 3000,
    });
  }
};

const toggleFavorito = async id => {
  try {
    await contactosStore.alternarFavorito(id);
  } catch (_error) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error al actualizar favorito',
      life: 3000,
    });
  }
};

const toggleFavoritos = () => {
  contactosStore.toggleFavoritos();
};
</script>

<style scoped lang="scss">
.home-view {
  min-height: 100vh;
  background-color: var(--app-bg);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;

  h1 {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }
}

.header-filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 250px;
}

.search-input {
  width: 100%;
}

.filter-actions {
  display: flex;
  gap: 0.5rem;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  padding: 1.25rem 1.5rem;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow);
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: var(--border-radius);
  flex-shrink: 0;

  i {
    font-size: 1.5rem;
  }

  &--primary {
    background: var(--primary-light);
    color: var(--primary-color);
  }

  &--warning {
    background: rgba(245, 158, 11, 0.12);
    color: var(--warning-color);
  }
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.contactos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  animation: fadeIn 0.5s ease;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  gap: 1rem;

  p {
    color: var(--text-secondary);
  }
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow);

  i {
    font-size: 4rem;
    color: var(--border-color);
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.5rem;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
  }

  p {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }

  .header-top {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;

    h1 {
      font-size: 1.5rem;
    }

    button {
      width: 100%;
    }
  }

  .header-filters {
    flex-direction: column;
  }

  .filter-actions {
    width: 100%;

    button {
      flex: 1;
    }
  }

  .contactos-grid {
    grid-template-columns: 1fr;
  }
}
</style>
