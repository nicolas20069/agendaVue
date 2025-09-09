<template>
  <!-- Si showConfirmation es falso, muestra el botón "Eliminar" -->
  <div v-if="!showConfirmation">
    <!-- Botón para iniciar la confirmación de borrado -->
    <a
      href="#"
      class="py-2 px-4 bg-red-500 rounded-full"
      @click="openDeleteConfirmation()"
      >Elimnar</a
    >
  </div>

  <!-- Si showConfirmation es verdadero, muestra los botones de confirmación -->
  <div v-else>
    <!-- Botón para confirmar la eliminación (aquí falta la lógica real de borrado) -->
    <a href="#" class="py-2 px-4 mx-1 bg-red-500 rounded-full">Si</a>
    <!-- Botón para cancelar la acción y ocultar la confirmación -->
    <a
      href="#"
      class="py-2 px-4 mx-1 bg-gray-500 rounded-full"
      @click="showConfirmation = false"
      >No</a
    >
  </div>
</template>

<script setup>
// Importa la función ref de Vue para crear variables reactivas
import { ref } from "vue";

// Crea una variable reactiva para controlar la visibilidad de la confirmación
const showConfirmation = ref(false);

// Función que muestra la confirmación de borrado al cambiar showConfirmation a true
const openDeleteConfirmation = () => {
  showConfirmation.value = true;
};
</script>

<style scoped> </style>

