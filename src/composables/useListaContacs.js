// Importa la función ref de Vue para crear variables reactivas
import { ref } from "vue";

// Importa la función para obtener todos los contactos desde el servicio
import { getAllContacts } from "../services/apiContacs";

// Crea una variable reactiva que almacena la lista de contactos inicial
const contactList = ref(getAllContacts());

// Define y exporta el composable personalizado para manejar la lista de contactos
export function useListaContacs() {
  // Variable reactiva para almacenar el mensaje de vacío
  const msjEmpy = ref("");

  // Función para mostrar el mensaje si la lista está vacía
  const showEmpy = (msj) => {
    // Si la lista de contactos está vacía, muestra el mensaje recibido
    if (contactList.value.length < 1) {
      msjEmpy.value = msj;
    } else {
      // Si hay contactos, limpia el mensaje
      msjEmpy.value = "";
    }
  };

  // Retorna las variables y métodos para ser usados en otros componentes
  return {
    contactList, // Lista reactiva de contactos
    msjEmpy, // Mensaje reactivo de vacío
    showEmpy, // Método para mostrar el mensaje de vacío
  };
}
