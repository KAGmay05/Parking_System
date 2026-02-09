import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed extensa...');

  // 🔥 limpiar datos (orden importa)
  await prisma.reservation.deleteMany();
  await prisma.vehicule.deleteMany();
  await prisma.parkingSpot.deleteMany();
  await prisma.user.deleteMany();

  // 🔐 passwords
  const adminPass = await bcrypt.hash('admin123', 10);
  const empPass = await bcrypt.hash('employee123', 10);
  const clientPass = await bcrypt.hash('client123', 10);

  // 👤 usuarios
  const admin = await prisma.user.create({
    data: {
      name: 'Administrador General',
      account: 'admin',
      password: adminPass,
      email: 'admin@parking.com',
      phoneNumber: '60000001',
      role: Role.ADMIN,
    },
  });

  const employees = await Promise.all(
    ['Laura', 'Carlos'].map((name, i) =>
      prisma.user.create({
        data: {
          name,
          account: `employee${i + 1}`,
          password: empPass,
          email: `employee${i + 1}@parking.com`,
          phoneNumber: `6000001${i + 1}`,
          role: Role.EMPLOYEE,
        },
      }),
    ),
  );

  const clients = await Promise.all(
    ['Juan', 'María', 'Pedro', 'Lucía', 'Andrés', 'Sofía'].map(
      (name, i) =>
        prisma.user.create({
          data: {
            name,
            account: `client${i + 1}`,
            password: clientPass,
            email: `client${i + 1}@mail.com`,
            phoneNumber: `7000000${i + 1}`,
            role: Role.CLIENT,
          },
        }),
    ),
  );

  // 🅿️ parking spots (20)
  const spots = await Promise.all(
    Array.from({ length: 20 }).map(() =>
      prisma.parkingSpot.create({ data: {} }),
    ),
  );

  // 🚗 vehículos (algunos clientes tienen 2)
  const vehicules: any[] = [];
  for (let i = 0; i < clients.length; i++) {
    vehicules.push(
      await prisma.vehicule.create({
        data: {
          matricule: `CAR-${i + 1}A`,
          clientId: clients[i].id,
        },
      }),
    );

    if (i % 2 === 0) {
      vehicules.push(
        await prisma.vehicule.create({
          data: {
            matricule: `CAR-${i + 1}B`,
            clientId: clients[i].id,
          },
        }),
      );
    }
  }

  const now = Date.now();

  // 📅 reservas pasadas
  await prisma.reservation.create({
    data: {
      clientId: clients[0].id,
      vehiculeId: vehicules[0].id,
      parkingSpotId: spots[0].id,
      startTime: new Date(now - 1000 * 60 * 60 * 5),
      endTime: new Date(now - 1000 * 60 * 60 * 3),
    },
  });

  // 🟢 reservas activas
  await prisma.reservation.create({
    data: {
      clientId: clients[1].id,
      vehiculeId: vehicules[1].id,
      parkingSpotId: spots[1].id,
      startTime: new Date(now - 1000 * 60 * 30),
      endTime: new Date(now + 1000 * 60 * 60),
    },
  });

  await prisma.parkingSpot.update({
    where: { id: spots[1].id },
    data: { occupied: true },
  });

  // ⏳ reservas futuras
  await prisma.reservation.create({
    data: {
      clientId: clients[2].id,
      vehiculeId: vehicules[2].id,
      parkingSpotId: spots[2].id,
      startTime: new Date(now + 1000 * 60 * 60 * 2),
      endTime: new Date(now + 1000 * 60 * 60 * 4),
    },
  });

  await prisma.reservation.create({
    data: {
      clientId: clients[3].id,
      vehiculeId: vehicules[3].id,
      parkingSpotId: spots[3].id,
      startTime: new Date(now + 1000 * 60 * 60 * 6),
      endTime: new Date(now + 1000 * 60 * 60 * 8),
    },
  });

  console.log('✅ Seed extensa completada');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
