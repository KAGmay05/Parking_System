# Parking_System
API para la gestión de reservas de plazas de aparcamiento.

## Descripción
- Gestión de usuarios con roles (Admin, Employee, Client)
- Reservas de plazas de estacionamiento
- Control de entrada/salida de vehículos
- Registro de actividad (logs) en MongoDB
- Autenticación JWT mediante cookies
  
## Tecnologías
- Node.js
- NestJS
- Prisma
- PostgreSQL
- MongoDB (logs)
- JWT Authentication
-Jest

## Instalación
```bash
npm install
```

### Variables de entorno (.env)

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/parking_db"
MONGODB_URI="mongodb://localhost:27017/parking_logs"
JWT_SECRET="tu_clave_secreta"
```

## Comandos necesarios
```bash
# 1. Ejecutar migraciones
npx prisma migrate dev

# 2. Poblar base de datos (opcional)
npx prisma db seed

# 3. Iniciar servidor
npm run start:dev
```
---

##  Arquitectura
```
src/
├── auth/           # Autenticación JWT y guards de roles
├── user/           # CRUD de usuarios
├── vehicule/       # Gestión de vehículos
├── parking/        # Plazas de estacionamiento
├── reservations/   # Sistema de reservas
├── logs/           # Registro de actividad (MongoDB)
└── prisma/         # Servicio de base de datos
```

---
##  Modelo de datos

```prisma
User {
  id, name, account, email, password, phoneNumber, role, isActive
  → vehicules[], reservations[]
}

Vehicule {
  id, plate, clientId
  → client (User), reservations[]
}

ParkingSpot {
  id, occupied, isActive
  → reservations[]
}

Reservation {
  id, startTime, endTime, clientId, vehiculeId, parkingSpotId
  → client (User), vehicule, parkingSpot
}
```

##  Endpoints principales

### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/app/auth/login` | Iniciar sesión |
| `POST` | `/app/auth/logout` | Cerrar sesión |

### Usuarios
| Método | Endpoint | Roles |
|--------|----------|-------|
| `GET` | `/app/user` | ADMIN, EMPLOYEE |
| `POST` | `/app/user` | ADMIN |
| `GET` | `/app/user/:id` | ADMIN, EMPLOYEE |
| `GET` | `/app/user/admin/all` | ADMIN |
| `PUT` | `/app/user/:id` | ADMIN |
| `DELETE` | `/app/user/:id` | ADMIN |

### Vehículos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/app/vehicules` | Listar vehículos |
| `POST` | `/app/vehicules` | Crear vehículo |
| `PATCH` | `/app/vehicules/:id` | Actualizar |
| `DELETE` | `/app/vehicules/:id` | Eliminar |

### Reservas
| Método | Endpoint | Roles | Descripción |
|--------|----------|-------|-------------|
| `POST` | `/app/reservations` | CLIENT | Crear reserva |
| `GET` | `/app/reservations` | ADMIN, EMPLOYEE | Listar todas |
| `PATCH` | `/app/reservations/:id` | CLIENT | Modificar propia |
| `DELETE` | `/app/reservations/:id/cancel` | CLIENT | Cancelar propia |
| `POST` | `/app/reservations/:id/entry` | EMPLOYEE | Registrar entrada |
| `POST` | `/app/reservations/:id/exit` | EMPLOYEE | Registrar salida |

### Plazas de Estacionamiento
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/app/parking` | Listar plazas activas |
| `GET` | `/app/parking/occupancy` | Ver ocupación detallada |
| `POST` | `/app/parking` | Crear plaza |
| `DELETE` | `/app/parking/:id` | Soft delete |
| `PATCH` | `/app/parking/:id/restore` | Restaurar plaza |

---

##  Testing

```bash
# Tests E2E
npm run test:e2e
```

## Documentación Swagger

Disponible en: `http://localhost:3000/api`

---

## Seguridad

- Autenticación mediante **JWT en cookies HttpOnly**
- Contraseñas hasheadas con **bcrypt**
- Validación de datos con **class-validator**
- Guards de roles para proteger endpoints

---

## Logs de actividad

El sistema registra en MongoDB:

- `RESERVATION_CREATED` - Nueva reserva
- `RESERVATION_UPDATED` - Modificación de reserva
- `CANCELLED_RESERVATION` - Cancelación
- `VEHICLE_ENTRY` - Entrada de vehículo
- `VEHICLE_EXIT` - Salida de vehículo
