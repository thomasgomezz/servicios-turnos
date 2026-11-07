# Sistema Backend de Turnos y Reservas

API REST desarrollada con **Node.js**, **Express** y **MongoDB Atlas** (Mongoose) para gestionar servicios y reservas, con vistas renderizadas desde el servidor usando **Handlebars** y actualizaciones en tiempo real con **Socket.io**.

Proyecto del curso **Backend I**.

---

## Tecnologías

- Node.js (ES Modules)
- Express
- MongoDB Atlas + Mongoose
- Express Handlebars
- Socket.io
- dotenv

---

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/thomasgomezz/servicios-turnos.git
cd servicios-turnos
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto, tomando como base `.env.example`:

```
PORT=8080
MONGO_URI=tu_cadena_de_conexion_de_mongodb_atlas
```

## Ejecución

```bash
npm start
```

El servidor queda disponible en `http://localhost:8080`.

---

## Arquitectura en capas

El proyecto está organizado en capas, cada una con una responsabilidad única:

```
routes → controllers → services → repositories → DAO → models (MongoDB)
```

| Capa | Responsabilidad |
|---|---|
| **routes** | Define las rutas y las conecta con su controller. No tiene lógica. |
| **controllers** | Leen `req`, llaman al service y responden con `res`. Traducen los errores a códigos HTTP. |
| **services** | Contienen las reglas de negocio y validaciones. No conocen `req` ni `res`. |
| **repositories** | Intermediarios entre los services y el acceso a datos. |
| **DAO** | Hablan directamente con MongoDB a través de los modelos de Mongoose. |
| **models** | Definen los esquemas de Mongoose (`service`, `booking`, `message`). |

Las vistas usan **las mismas capas** que la API: los controllers de vistas piden los datos a los services, igual que los controllers de la API.

---

## Estructura del proyecto

```
src/
├── config/
│   ├── env.config.js
│   └── db.config.js
├── controllers/
│   ├── services.controller.js
│   ├── bookings.controller.js
│   └── views.controller.js
├── services/
│   ├── services.service.js
│   └── bookings.service.js
├── repositories/
│   ├── services.repository.js
│   └── bookings.repository.js
├── dao/
│   ├── services.dao.js
│   └── bookings.dao.js
├── models/
│   ├── service.model.js
│   ├── booking.model.js
│   └── message.model.js
├── routes/
│   ├── services.router.js
│   ├── bookings.router.js
│   └── views.router.js
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   ├── services.handlebars
│   └── availability.handlebars
├── public/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── socket.js
├── app.js
└── server.js
```

---

## Endpoints de la API

### Services — `/api/services`

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/services` | Lista todos los servicios. Acepta filtros opcionales `?category=` y `?available=` |
| GET | `/api/services/:sid` | Obtiene un servicio por su id |
| POST | `/api/services` | Crea un servicio (valida todos los campos) |
| PUT | `/api/services/:sid` | Modifica un servicio |
| DELETE | `/api/services/:sid` | Elimina un servicio |

Ejemplo de body para crear un servicio:

```json
{
  "name": "Corte de pelo",
  "description": "Corte clásico con lavado incluido",
  "duration": 30,
  "price": 5500,
  "category": "Peluquería",
  "available": true
}
```

### Bookings — `/api/bookings`

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/bookings` | Crea una reserva (puede iniciar sin servicios) |
| GET | `/api/bookings/:bid` | Obtiene una reserva por su id |
| POST | `/api/bookings/:bid/services/:sid` | Agrega un servicio a la reserva. Si ya estaba, aumenta su cantidad |

### Códigos de respuesta

- **200** OK
- **201** Creado
- **400** Datos inválidos o incompletos
- **404** Recurso no encontrado
- **500** Error interno del servidor

---

## Vistas (Handlebars)

| Ruta | Descripción |
|---|---|
| `/views/services` | Tabla con todos los servicios: nombre, descripción, duración, precio, categoría y disponibilidad |
| `/views/availability` | Servicios separados en **disponibles** y **no disponibles** |

Todas las vistas muestran datos reales de MongoDB; no hay información escrita a mano en los archivos `.handlebars`.

---

## Tiempo real (Socket.io)

Socket.io se configura en `server.js` usando el mismo servidor HTTP que Express. Cuando se realiza una acción real sobre un servicio desde la API, el servidor emite un evento a todos los navegadores conectados:

| Acción | Evento emitido |
|---|---|
| `POST /api/services` | `serviceCreated` |
| `PUT /api/services/:sid` | `serviceUpdated` |
| `DELETE /api/services/:sid` | `serviceDeleted` |

El archivo `public/js/socket.js` escucha esos eventos y actualiza la vista abierta **sin recargar la página**:

- En `/views/services`, agrega, modifica o quita filas de la tabla.
- En `/views/availability`, mueve el servicio entre "Disponibles" y "No disponibles" cuando cambia su disponibilidad.

### Cómo probarlo

1. Iniciar el servidor y abrir `http://localhost:8080/views/availability` en el navegador.
2. Desde Postman, hacer un `PUT /api/services/:sid` con el body:

```json
{ "available": false }
```

3. El servicio pasa a la lista de "No disponibles" automáticamente, sin recargar.