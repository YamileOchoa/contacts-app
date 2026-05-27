# Contacts App

App de contactos con Node.js y PostgreSQL.

## Requisitos previos

- Node.js 18+
- PostgreSQL 15+

## Configuración

### 1. Clonar el repositorio

```bash
git clone <https://github.com/YamileOchoa/contacts-app.git>
cd contacts-app
```

### 2. Crear la base de datos en PostgreSQL

```sql
CREATE DATABASE contactsdb;
```

### 3. Configurar variables de entorno

Dentro de la carpeta `backend/`, crear un archivo `.env` basado en `.env.example`:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=contactsdb
DB_USER=postgres
DB_PASSWORD=tu_contraseña
PORT=3000
```

### 4. Instalar dependencias y levantar el backend

```bash
cd backend
npm install
npm start
```

La API quedará corriendo en http://localhost:3000

### 5. Abrir el frontend

Asegúrate de estar en la carpeta raíz del proyecto y ejecuta `start frontend/index.html`

## Estructura

```
contacts-app/
├── backend/
│   ├── src/
│   │   ├── index.js    # servidor Express
│   │   ├── db.js       # conexión PostgreSQL
│   │   └── routes.js   # endpoints CRUD
│   ├── package.json
│   └── .env            # variables de entorno
├── frontend/
│   └── index.html      # UI
└── README.md
```

## Endpoints API

| Método | Ruta              | Descripción       |
| ------ | ----------------- | ----------------- |
| GET    | /api/contacts     | Listar contactos  |
| GET    | /api/contacts/:id | Ver un contacto   |
| POST   | /api/contacts     | Crear contacto    |
| PUT    | /api/contacts/:id | Editar contacto   |
| DELETE | /api/contacts/:id | Eliminar contacto |
