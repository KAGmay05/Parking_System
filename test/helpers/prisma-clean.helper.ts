import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function cleanReservations() {
  await prisma.reservation.deleteMany({});
}

export async function resetParkingSpots() {
  await prisma.parkingSpot.updateMany({
    data: { occupied: false },
  });
}

export async function cleanDatabase() {
  await cleanReservations();
  await resetParkingSpots();
}

export { prisma };
