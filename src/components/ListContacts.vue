<script setup>
// Importa funciones de Vue para reactividad y efectos
import { computed, watch, watchEffect } from "vue";

// Importa el composable personalizado para manejar la lista de contactos
import { useListaContacs } from "../composables/useListaContacs";

// Importa el componente BtnDelete para mostrar el botón de eliminar
import BtnDelete from "./BtnDelete.vue";

// Define las propiedades que recibe el componente, en este caso 'title'
const props = defineProps({
  title: {
    type: String,
    default: "lista",
  },
});

// Obtiene los estados y métodos del composable de contactos
const { contactList, msjEmpy, showEmpy } = useListaContacs();

// Observa los cambios en contactList y ejecuta showEmpy cada vez que cambia
watchEffect(() => {
  console.log(contactList.value); // Muestra en consola la lista actual de contactos
  showEmpy("No se encontro resultados"); // Actualiza el mensaje si no hay resultados
});

// Calcula el total de recompensas sumando el campo 'recompensa' de cada contacto
const totalRecompesa = computed(() => {
  return contactList.value.reduce(
    (accumulator, contact) => accumulator + contact.recompensa,
    0
  );
});

// Método alternativo para calcular el total de recompensas
const totalRecompesas = () => {
  return contactList.value.reduce(
    (accumulator, contact) => accumulator + contact.recompensa,
    0
  );
};
</script>

<template>
  <!-- Contenedor principal con margen -->
  <div class="m-6">
    <!-- Título de la lista y muestra el total de recompensas -->
    <h3 class="text-xl my-3">{{ title }} - {{ totalRecompesa }}</h3>

    <!-- Tabla para mostrar los contactos -->
    <table class="table-fixed">
      <thead>
        <!-- Encabezados de la tabla -->
        <th>Foto</th>
        <th>Nombres</th>
        <th>numero</th>
        <th>correo</th>
        <th>acccion</th>
      </thead>
      <tbody>
        <!-- Recorre la lista de contactos y muestra cada uno en una fila -->
        <tr v-for="contact in contactList">
          <!-- Muestra el id del contacto (puede usarse como foto/avatar) -->
          <td class="p-3 border-b-2">{{ contact.id }}</td>
          <!-- Muestra el nombre del contacto -->
          <td class="p-3 border-b-2">{{ contact.name }}</td>
          <!-- Muestra el número de teléfono -->
          <td class="p-3 border-b-2">{{ contact.phone }}</td>
          <!-- Muestra el correo electrónico -->
          <td class="p-3 border-b-2">{{ contact.email }}</td>
          <!-- Celda de acciones: editar y eliminar -->
          <td class="flex items-center">
            <!-- Botón para editar el contacto (sin funcionalidad aún) -->
            <a href="#" class="py-2 px-4 mx-2 bg-purple-800 rounded-full"
              >Editar</a
            >
            <!-- Componente BtnDelete para eliminar el contacto -->
            <BtnDelete />
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Muestra el mensaje de vacío si no hay resultados -->
    <p class="text-red-800">{{ msjEmpy }}</p>
  </div>
</template>
