<<<<<<< HEAD
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
=======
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
>>>>>>> fdac7d97d7402a435f82b00cef6e877e01792bde
