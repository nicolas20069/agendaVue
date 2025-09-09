<script setup>
  // Importa las funciones ref y reactive de Vue para crear variables reactivas
  import { ref, reactive } from 'vue';

  // Importa el composable personalizado para manejar la lista de contactos y mensajes
  import { useListaContacs } from '../composables/useListaContacs';

  // Define los eventos que puede emitir este componente, en este caso 'filterContact'
  const emit = defineEmits(['filterContact'])

  // Crea un objeto reactivo para los estilos del botón de búsqueda
  const stylesBtn = reactive({
    'background': 'blue', // color de fondo inicial del botón
    'color': 'blank'      // color de texto inicial del botón (debería ser 'black')
  })

  // Variable reactiva para almacenar la palabra clave de búsqueda
  const kword = ref('')

  // Obtiene los estados y métodos del composable de contactos
  const { msjEmpy, showEmpy } = useListaContacs()

  // Método que se ejecuta cuando el input recibe foco
  const isFocus = () => {
    // Cambia el color de fondo y texto del botón cuando el input está enfocado
    stylesBtn.background = 'grey'
    stylesBtn.color = 'white'
  }

  // Método que se ejecuta al escribir en el input
  const filtrarDatos = () => {
    // Actualiza el mensaje de vacío
    showEmpy('Pruebe otra palabra')
    // Emite el evento 'filterContact' al componente padre, enviando la palabra clave
    emit('filterContact', kword.value)
  }
</script>

<template>
  <!-- Contenedor principal con alineación de elementos -->
  <div class="flex items-center">
    <!-- Input de texto para buscar contactos -->
    <input 
      type="text" 
      class="block flex-1 border-0 bg-white py-1.5 pl-1 text-gray-900 placeholder:text-gray-400" 
      placeholder="buscar.."
      @focus="isFocus"           
      @input="filtrarDatos()"   
      v-model="kword">           
    <!-- Botón para buscar (el evento searchContacts no está implementado en el script) -->
    <button 
      class="bg-blue-500 py-1.5 px-5"
      :style="stylesBtn"         
      @click="$emit('searchContacts')"
      >Buscar</button>
  </div>
  <!-- Muestra el mensaje de vacío si no hay resultados -->
  <p class="text-red-500">{{ msjEmpy  }}</p>
</template>