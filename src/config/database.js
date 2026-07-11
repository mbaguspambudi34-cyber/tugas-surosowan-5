import { PrismaClient } from '@prisma/client';

// Membuat instance Prisma Client sekali saja.
// Ini membantu menghindari pembuatan koneksi berulang saat aplikasi berjalan.
const prisma = new PrismaClient();

export default prisma;
