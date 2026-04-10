import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@cs301.com' },
    update: {},
    create: {
      email: 'admin@cs301.com',
      passwordHash: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
    },
  });

  // Create test user
  const testPassword = await bcrypt.hash('test123', 10);
  const testUser = await prisma.user.upsert({
    where: { email: 'test@cs301.com' },
    update: {},
    create: {
      email: 'test@cs301.com',
      passwordHash: testPassword,
      firstName: 'Test',
      lastName: 'User',
      role: 'USER',
    },
  });

  // Create user profiles
  await prisma.userProfile.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      bio: 'System administrator for CS301 project',
      phone: '+1-555-0101',
      address: '123 Admin St, Tech City, TC 12345',
    },
  });

  await prisma.userProfile.upsert({
    where: { userId: testUser.id },
    update: {},
    create: {
      userId: testUser.id,
      bio: 'Test user for CS301 project demonstration',
      phone: '+1-555-0102',
      address: '456 Test Ave, Sample City, SC 67890',
    },
  });

  // Create sample data items
  const sampleData = [
    {
      userId: admin.id,
      title: 'Welcome to CS301 Project',
      content: 'This is a sample data item created by the system admin.',
      category: 'Announcement',
      status: 'PUBLISHED' as const,
      priority: 'HIGH' as const,
      tags: ['welcome', 'announcement', 'cs301'],
    },
    {
      userId: testUser.id,
      title: 'Sample User Data',
      content: 'This is a sample data item created by a test user.',
      category: 'User Content',
      status: 'DRAFT' as const,
      priority: 'MEDIUM' as const,
      tags: ['sample', 'user', 'draft'],
    },
    {
      userId: admin.id,
      title: 'Project Guidelines',
      content: 'Guidelines and best practices for the CS301 project development.',
      category: 'Documentation',
      status: 'PUBLISHED' as const,
      priority: 'HIGH' as const,
      tags: ['guidelines', 'documentation', 'best-practices'],
    },
  ];

  for (const data of sampleData) {
    await prisma.dataItem.create({
      data: {
        ...data,
        metadata: {
          createdFor: 'CS301 Project Demo',
          version: '1.0.0',
        },
      },
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
