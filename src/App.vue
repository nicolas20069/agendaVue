<script setup>
// Importa la función ref de Vue para crear variables reactivas
import { ref } from "vue";

// Importa el componente de búsqueda de contactos
import SearchContacts from "./components/SearchContacts.vue";
// Importa el componente que muestra la lista de contactos
import ListContacts from "./components/ListContacts.vue";
// Importa la función para obtener todos los contactos desde el servicio
import { getAllContacts } from "./services/apiContacs";
// Importa el composable personalizado para manejar la lista de contactos
import { useListaContacs } from "./composables/useListaContacs.js";

// Obtiene el estado reactivo contactList desde el composable
const { contactList } = useListaContacs();

// Define el título principal de la agenda
const title = "Mi Agenda - Lista de contactos";

// Función para limpiar la lista de contactos y asignar una nueva lista
const clearList = (newList) => {
  contactList.value = newList;
};

// Función para filtrar la lista de contactos según la palabra clave recibida
const filterListContact = (kword) => {
  // Si la palabra clave está vacía, restaura la lista original de contactos
  if (kword.trim() === "") {
    contactList.value = getAllContacts();
  }
  // Filtra la lista de contactos por nombre, ignorando mayúsculas/minúsculas
  contactList.value = contactList.value.filter((contact) => {
    return contact.name.toLowerCase().includes(kword.toLowerCase());
  });
};
</script>

<template>
  <!-- Contenedor principal con estilos flex y padding -->
  <div class="flex items-center flex-col p-5">
    <!-- Título de la agenda -->
    <h1 class="text-xl m-4">{{ title }}</h1>
    <!-- Componente de búsqueda de contactos, emite el evento filterContact -->
    <SearchContacts @filterContact="filterListContact" />

    <!-- Componente que muestra la lista de contactos -->
    <ListContacts title="Lista de Resultados" />

    <!-- Botón para limpiar la lista de contactos -->
    <div>
      <button class="bg-blue-500 py-1.5 px-5" @click="clearList()">
        Limpiar
      </button>
    </div>
  </div>
</template>
