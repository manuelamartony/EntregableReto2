# EntregableReto2

## 🚀 Cómo ejecutar la aplicación

### Requisitos para ejecutarlo
- Node.js (versión 14 o superior)
- npm (incluido en Node.js)

### Instalación

1. Clona o descarga el proyecto

2. Instala las dependencias
npm install

3. Ejecuta la aplicación
npm start



## Funcionalidades implementadas

### Gestión de gastos (Pagina principal)
- Se pueden ver, crear y modificar los datos
- Se pueden ver los gastos en una tabla ordenada inicialmente por id y luego con el gasto nuevo arriba del todo
- Se puede filtrar por mes , año y/o categoría (se puede usar multiples filtros a la vez)
- Aparece el monto total de gastos y al filtrarse se adapta al filtro

### Gestión de gastos (Modal para crear y modificar gastos)
- Al crear aparece un formulario a traves de un modal
- Este tiene como requisito agregar monto, fecha y categoría pero no descripción
- Se valida que el monto sea un real, la categría sea una de las predeterminadas y la fecha sea valida

### Base de Datos
- Base de datos local SQLite
- Una única tabla llamada gastos
- Si se agrega, borra o modifica un dato el cambio es permanente en la base de datos

### Arquitectura
- **Separación de responsabilidades**: 
  - `main.js`: Proceso principal de Electron
  - `db.js`: Inicialización de la base de datos
  - `pantalla.js`: Donde se maneja las funciones de tanto la pantalla principal como el modal
  - `pantalla.html`: Estructura de la aplicación
  - `styles.css`: Diseño de la aplicación


### Categorías predefinidas
8 categorías comunes:
1. Alimentación
2. Transporte
3. Vivienda
4. Educación
5. Salud
6. Viajes
7. Deportes
8. Tecnología



## Cosas que faltan
- Falta poder personalizar las categorías
- Falta poder crear las graficas
- Solo se puede agregar una categoría a la ves
- Modo claro/oscuro
- Que no se puedan poner fechas que sean despues del día actual
- Los estilos de agregar y modificar







