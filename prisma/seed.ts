import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);

  // Create SuperAdmin
  const superadmin = await prisma.user.upsert({
    where: { email: 'superadmin@sekolahkita.com' },
    update: {},
    create: {
      email: 'superadmin@sekolahkita.com',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'superadmin',
    },
  });

  console.log('SuperAdmin created:', superadmin.email);

  // Create Sample School
  const school = await prisma.school.upsert({
    where: { slug: 'sman1-jakarta' },
    update: {},
    create: {
      name: 'SMAN 1 Jakarta',
      slug: 'sman1-jakarta',
      email: 'info@sman1jakarta.sch.id',
      address: 'Jl. Budi Utomo No.7, Jakarta Pusat',
      phone: '021-3446033',
      vision: 'Menjadi sekolah unggulan yang menghasilkan lulusan berakhlak mulia dan berprestasi global.',
      mission: '1. Menyelenggarakan pendidikan berkualitas. 2. Membentuk karakter siswa yang religius dan nasionalis.',
      subscription: {
        create: {
          plan: 'premium',
          status: 'active',
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          maxStudents: 1000,
          maxTeachers: 100,
          storageLimit: 10000,
        },
      },
    },
  });

  console.log('Sample school created:', school.name);

  // Create School Admin
  const schoolAdmin = await prisma.user.upsert({
    where: { email: 'admin@sman1jakarta.sch.id' },
    update: {},
    create: {
      email: 'admin@sman1jakarta.sch.id',
      password: hashedPassword,
      name: 'Admin SMAN 1',
      role: 'school_admin',
      schoolId: school.id,
    },
  });

  console.log('School Admin created:', schoolAdmin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
