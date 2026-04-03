import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { prisma } from './src/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());

  // --- API Routes ---

  // Auth Routes
  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await prisma.user.findUnique({
        where: { email },
        include: { school: true },
      });

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role, schoolId: user.schoolId },
        JWT_SECRET,
        { expiresIn: '1d' }
      );

      res.cookie('token', token, { httpOnly: true });
      res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, school: user.school } });
    } catch (error) {
      res.status(500).json({ error: 'Login failed' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out' });
  });

  // School Public Routes
  app.get('/api/schools/:slug', async (req, res) => {
    const { slug } = req.params;
    try {
      const school = await prisma.school.findUnique({
        where: { slug },
        include: {
          news: { take: 5, orderBy: { createdAt: 'desc' } },
          announcements: { take: 5, orderBy: { createdAt: 'desc' } },
        },
      });
      if (!school) return res.status(404).json({ error: 'School not found' });
      res.json(school);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch school' });
    }
  });

  // SuperAdmin Routes (Manage Schools)
  app.get('/api/superadmin/schools', async (req, res) => {
    // TODO: Add role check middleware
    try {
      const schools = await prisma.school.findMany({
        include: { subscription: true },
      });
      res.json(schools);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch schools' });
    }
  });

  app.post('/api/superadmin/schools', async (req, res) => {
    const { name, slug, email, plan } = req.body;
    try {
      const school = await prisma.school.create({
        data: {
          name,
          slug,
          email,
          subscription: {
            create: {
              plan,
              status: 'active',
              endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
              maxStudents: plan === 'premium' ? 1000 : plan === 'basic' ? 500 : 100,
              maxTeachers: plan === 'premium' ? 100 : plan === 'basic' ? 50 : 10,
              storageLimit: plan === 'premium' ? 10000 : plan === 'basic' ? 5000 : 1000,
            },
          },
        },
      });
      res.json(school);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create school' });
    }
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
