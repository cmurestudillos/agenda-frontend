<template>
  <Card class="contacto-card">
    <template #header>
      <div class="card-header">
        <div class="contacto-avatar" :style="{ backgroundColor: avatarColor }">{{ iniciales }}</div>
        <Button
          v-tooltip.top="contacto.favorito ? 'Quitar de favoritos' : 'Agregar a favoritos'"
          :icon="contacto.favorito ? 'pi pi-star-fill' : 'pi pi-star'"
          :class="['btn-favorito', { 'is-favorito': contacto.favorito }]"
          text
          rounded
          @click="emit('toggleFavorito', contacto._id)" />
      </div>
    </template>

    <template #content>
      <div class="contacto-info">
        <h3 class="contacto-nombre">{{ contacto.nombre }}</h3>
        <div class="contacto-detalle">
          <i class="pi pi-phone"></i>
          <span>{{ contacto.telefono }}</span>
        </div>
        <div v-if="contacto.email" class="contacto-detalle">
          <i class="pi pi-envelope"></i>
          <span>{{ contacto.email }}</span>
        </div>
        <div v-if="contacto.notas" class="contacto-notas">
          <i class="pi pi-comment"></i>
          <span>{{ contacto.notas }}</span>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="card-actions">
        <Button icon="pi pi-pencil" label="Editar" text size="small" @click="emit('editar', contacto)" />
        <Button
          icon="pi pi-trash"
          label="Eliminar"
          text
          severity="danger"
          size="small"
          @click="emit('eliminar', contacto._id)" />
      </div>
    </template>
  </Card>
</template>

<script setup>
import { computed } from 'vue';
import Card from 'primevue/card';
import Button from 'primevue/button';

const props = defineProps({
  contacto: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['editar', 'eliminar', 'toggleFavorito']);

const AVATAR_COLORS = ['#4f46e5', '#7c3aed', '#0891b2', '#059669', '#d97706', '#dc2626', '#db2777', '#2563eb'];

const iniciales = computed(() => {
  const partes = (props.contacto.nombre || '').trim().split(/\s+/);
  if (partes.length === 1) return partes[0].charAt(0).toUpperCase();
  return (partes[0].charAt(0) + partes[1].charAt(0)).toUpperCase();
});

const avatarColor = computed(() => {
  const nombre = props.contacto.nombre || '';
  let hash = 0;
  for (let i = 0; i < nombre.length; i++) {
    hash = nombre.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
});
</script>

<style scoped lang="scss">
.contacto-card {
  height: 100%;
  transition: var(--transition);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--box-shadow-lg);
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1rem 0;
  min-height: 40px;
}

.contacto-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  flex-shrink: 0;
}

.btn-favorito {
  color: #94a3b8;
  transition: var(--transition);

  &.is-favorito {
    color: #fbbf24;
  }

  &:hover {
    color: #fbbf24;
  }
}

.contacto-info {
  min-height: 120px;
}

.contacto-nombre {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.contacto-detalle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  font-size: 0.95rem;

  i {
    color: var(--primary-color);
    font-size: 0.9rem;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.contacto-notas {
  display: flex;
  gap: 0.5rem;
  color: var(--text-secondary);
  margin-top: 0.75rem;
  font-size: 0.9rem;
  font-style: italic;

  i {
    color: var(--primary-color);
    font-size: 0.9rem;
    margin-top: 2px;
  }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}

.card-actions {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .contacto-nombre {
    font-size: 1.1rem;
  }

  .card-actions {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
}
</style>
