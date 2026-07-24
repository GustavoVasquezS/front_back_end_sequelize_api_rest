# Front/Back con Sequelize - API REST de Clientes

Backend en Node/Express con Sequelize (ORM) sobre PostgreSQL, mas un frontend simple que consume la API con `fetch`. CRUD minimo (listar/crear) sobre un modelo `Cliente` (nombre, email).

## Requisitos

- Node.js instalado
- PostgreSQL instalado (con `psql` disponible, o cualquier cliente para crear la base)

## Instalacion

1. Entra a la carpeta del proyecto:
   ```
   cd front_back_end_sequelize_api_rest
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Crea la base de datos en Postgres:
   ```
   psql -U postgres -h 127.0.0.1
   ```
   Dentro de psql:
   ```sql
   CREATE DATABASE clientes_db;
   \q
   ```

4. Copia `.env.example` a `.env` y ajusta las credenciales segun tu instalacion de Postgres:
   ```
   DB_NAME=clientes_db
   DB_USER=postgres
   DB_PASS=postgres
   DB_HOST=localhost
   ```
   El proyecto se probo con `DB_PASS=postgres`; si tu Postgres local usa esa misma clave no necesitas cambiar nada.

## Uso

1. Levanta el servidor:
   ```
   npm start
   ```
   Sequelize se conecta, sincroniza el modelo (crea la tabla `clientes` si no existe) y el servidor queda escuchando en el puerto 3000.

2. Abre `http://localhost:3000` en el navegador:
   - Boton **"Listar clientes"** trae todos los registros (`GET /clientes`).
   - Formulario **nombre + email** agrega un cliente nuevo (`POST /clientes`).

La tabla `clientes` ya tiene 2 registros de prueba, creados durante el desarrollo de este proyecto (quedaron a proposito, para que al abrir "Listar clientes" se vea algo desde el primer uso):

| Nombre     | Email                |
|------------|----------------------|
| Juan Perez | `juan@test.com`      |
| Ana Godoy  | `anagodoy@test.com`  |

## Endpoints

- `GET /clientes` — devuelve todos los clientes.
- `POST /clientes` — crea un cliente. Body:
  ```json
  { "nombre": "Juan Perez", "email": "juan@test.com" }
  ```
  Responde `201` con el registro creado, o `400 { "ok": false, "mensaje": "..." }` si falla. Los casos posibles:
  - Nombre invalido (vacio, muy corto, o con numeros/simbolos) → `"El nombre no es valido"`.
  - Email con formato invalido (sin `@` o sin dominio) → `"El email no es valido"`.
  - Email duplicado (la columna es unica) → mensaje de restriccion de Postgres/Sequelize.

  Esta validacion corre tanto en el frontend (antes de enviar el formulario) como en el backend (por si se llama a la API directamente).

## Estructura

```
front_back_end_sequelize_api_rest/
├── db/sequelize.js       # conexion Sequelize (lee variables de entorno)
├── models/Cliente.js     # modelo Cliente -> tabla "clientes"
├── routes/clientes.js    # GET / y POST /
├── public/                # frontend estatico (index.html, style.css)
├── index.js                # servidor Express, sirve el frontend y monta /clientes
└── .env.example             # plantilla de variables de entorno
```
