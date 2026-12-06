## 13-ORM

API REST de libros con Express, Sequelize y PostgreSQL.

## Descripcion

Este proyecto implementa una API REST para administrar libros. Permite consultar,
crear, actualizar y eliminar registros con operaciones CRUD. Express gestiona las
solicitudes HTTP, Sequelize conecta el modelo `Book` con PostgreSQL y el servidor
registra un conjunto inicial de libros al arrancar, sin duplicarlos.

## Uso

Necesitas Node.js y PostgreSQL, además de una base de datos creada para la
aplicación. Configura estas variables en un archivo `.env` en la raíz del proyecto:

```env
DB_NAME=nombre_de_la_base
DB_USER=usuario_de_postgres
DB_PASSWORD=contraseña
DB_HOST=localhost
DB_PORT=5432
PORT=3000
```

`DB_HOST`, `DB_PORT` y `PORT` son opcionales; sus valores predeterminados son
`localhost`, `5432` y `3000`, respectivamente. Instala las dependencias e inicia
el servidor:

```bash
npm install
npm start
```

La API estará disponible en `http://localhost:3000/api/books` (o en el puerto
configurado). Por ejemplo, para crear un libro:

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert C. Martin","year":2008}'
```

## Estructura de proyecto

```text
13-ORM/
├── .env                  # Variables de entorno locales con las credenciales de PostgreSQL
├── .gitignore            # Archivos y carpetas que Git debe ignorar
├── app.js                # Configura Express, los middleware y las rutas principales
├── server.js             # Conecta con PostgreSQL, sincroniza el modelo y inicia el servidor
├── package.json          # Configuracion del proyecto, dependencias y scripts npm
├── package-lock.json     # Versiones exactas del arbol de dependencias instalado
├── seedBooks.js          # Contiene los libros iniciales y evita duplicarlos al sembrar
├── config/
│   └── connection.js     # Crea y configura la conexion de Sequelize con PostgreSQL
├── models/
│   └── Book.js           # Define el modelo Book y sus campos title, author y year
└── routes/
    └── bookRoutes.js     # Implementa las operaciones CRUD del recurso /api/books
```

## Mapa de conexiones

Las flechas del siguiente diagrama indican que el archivo de origen importa o
utiliza el archivo de destino. Las dependencias externas provienen de npm.

```mermaid
graph TD
    server["server.js"] --> dotenv["dotenv"]
    server --> app["app.js"]
    server --> connection["config/connection.js"]
    server --> seed["seedBooks.js"]

    app --> express["express"]
    app --> routes["routes/bookRoutes.js"]

    routes --> express
    routes --> book["models/Book.js"]

    seed --> connection
    seed --> book

    book --> sequelizeLib["sequelize"]
    book --> connection
    connection --> sequelizeLib
    connection --> dotenv
```

### Flujo de ejecución

1. `server.js` carga las variables de entorno, importa la aplicación, la
   conexión y la función de sembrado.
2. Antes de escuchar solicitudes, autentica y sincroniza Sequelize con
   PostgreSQL y ejecuta `seedBooks()`.
3. `app.js` configura Express y monta `bookRoutes.js` bajo `/api/books`.
4. Las rutas llaman al modelo `Book`; este usa la instancia de Sequelize
   configurada en `config/connection.js` para consultar la base de datos.

![Diagrama del flujo de ejecución](./src/img/graphTD.png)

```mermaid
flowchart LR
    client["Cliente HTTP"] --> server["server.js"]
    server --> app["app.js"]
    app --> routes["routes/bookRoutes.js"]
    routes --> book["models/Book.js"]
    book --> connection["config/connection.js"]
    connection --> postgres["PostgreSQL"]
    postgres --> connection
    connection --> book
    book --> routes
    routes --> app
    app --> client
```

### Requisitos

- Node.js
- PostgreSQL
- Una base de datos existente

### Configuracion

Crea un archivo `.env` a partir de `.env.example` y configura las credenciales.

```bash
npm install
npm start
```

El servidor crea o sincroniza la tabla `Books` al iniciar y registra los libros iniciales sin duplicarlos.

### Scripts

- `npm start`: inicia la API
- `npm run dev`: inicia la API con reinicio automatico
- `npm run seed`: crea/sincroniza la tabla y ejecuta el sembrado

### API

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`