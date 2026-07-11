import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Hapus data lama agar seeder dapat diulang.
  await prisma.todo.deleteMany();
  await prisma.user.deleteMany();

  const users = [];

  for (let i = 1; i <= 5; i++) {
    const hashedPassword = await bcrypt.hash(`password${i}`, 10);
    const user = await prisma.user.create({
      data: {
        name: `User ${i}`,
        email: `user${i}@example.com`,
        password: hashedPassword,
      },
    });
    users.push(user);
  }

  for (let i = 1; i <= 20; i++) {
    const user = users[i % users.length];
    await prisma.todo.create({
      data: {
        title: `Todo ${i}`,
        description: `Deskripsi tugas ke-${i}`,
        status: i % 4 === 0 ? 'completed' : i % 3 === 0 ? 'in_progress' : 'pending',
        priority: i % 3 === 0 ? 'high' : i % 2 === 0 ? 'medium' : 'low',
        dueDate: new Date(Date.now() + i * 86400000),
        userId: user.id,
      },
    });
  }

  console.log('Seeder berhasil dijalankan.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
