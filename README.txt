================================================================================
                    DOCUMENTO DE APOYO DE IA - EVA 2
              Panel de Gestión de Usuarios (HTML, CSS, JavaScript)
================================================================================

1. ¿QUÉ LE PEDÍ A LA IA?
--------------------------------------------------------------------------------

   a) Crear un panel de gestión de usuarios (CRUD) usando exclusivamente
      HTML, CSS y JavaScript vanilla (sin TypeScript ni frameworks JS).

   b) Incluir Bootstrap 5 de forma local (archivo bootstrap.min.css dentro
      del proyecto), sin depender de CDN ni conexión a internet.

   c) Implementar las siguientes funcionalidades:
      - Agregar usuarios con nombre, edad y rol (con validación).
      - Cambiar el estado de un usuario (activo/inactivo).
      - Eliminar usuarios.
      - Filtrar por rol (Todos, Administrador, Usuario).
      - Ordenar por edad (ascendente/descendente).
      - Mostrar estadísticas en tiempo real (total, activos, inactivos)
        con barras de progreso animadas.

   d) Que el diseño fuera visualmente atractivo y profesional, con una
      estética "dark glassmorphism": fondo oscuro, tarjetas con efecto
      vidrio, gradientes de color (cyan, magenta, verde), tipografía
      Poppins y animaciones sutiles.

   e) Validar el código, mejorar nombres de variables y proponer mejoras
      de estructura general.

2. ¿QUÉ MEJORAS APLICÓ / SUGIRIÓ LA IA?
--------------------------------------------------------------------------------

   ESTRUCTURA Y ORGANIZACIÓN
   - Separación de archivos: index.html (estructura), styles.css (estilos)
     y app.js (lógica), siguiendo buenas prácticas de desarrollo web.
   - Uso de un array de objetos como fuente de datos centralizada, lo que
     facilita las operaciones CRUD sin manipular el DOM directamente.

   NOMBRES DE VARIABLES Y FUNCIONES
   - Se usaron nombres descriptivos en español para mayor claridad:
       * usuarios           → arreglo principal de datos
       * agregarUsuario()   → función para crear un nuevo registro
       * eliminarUsuario()  → función para borrar un registro
       * cambiarEstado()    → función para activar/desactivar
       * filtrarYRenderizar() → función que aplica filtros y redibuja la tabla
       * calcularEstadisticas() → función que actualiza contadores y barras

   VALIDACIÓN DE DATOS
   - Se implementó validarFormulario() que verifica:
       * Que el nombre no esté vacío.
       * Que la edad sea un número mayor a 0.
   - Los mensajes de error se muestran en un contenedor visual con estilo
     coherente al diseño general.

   INTERFAZ DE USUARIO
   - Tarjetas de estadísticas con íconos, colores diferenciados y barras
     de progreso que se actualizan en tiempo real.
   - Badges de colores para roles (morado para Administrador, cyan para
     Usuario) y estados (verde para Activo, rojo para Inactivo).
   - Animaciones CSS (fadeInUp) para que los elementos aparezcan con
     transición suave al cargar la página.
   - Efectos hover en las filas de la tabla y en los botones.
   - Diseño responsive mediante CSS Grid y media queries.

   RENDIMIENTO Y BUENAS PRÁCTICAS
   - Re-renderizado eficiente: se reconstruye solo el contenido de la
     tabla y las estadísticas cuando hay cambios, en lugar de recargar
     toda la página.
   - Uso de template literals para generar HTML dinámico de forma legible.
   - IDs autoincrementales para evitar colisiones al agregar/eliminar.
   - Bootstrap incluido localmente para cumplir el requisito de no
     depender de recursos en línea.

================================================================================
                         Fin del documento
================================================================================
