import { NextResponse } from 'next/server';
import { prisma } from '@/src/lib/db';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const slug = params.slug;
  try {
    const school = await prisma.school.findUnique({
      where: { slug },
      include: {
        news: { take: 5, orderBy: { createdAt: 'desc' } },
        announcements: { take: 5, orderBy: { createdAt: 'desc' } },
      },
    });
    if (!school) return NextResponse.json({ error: 'School not found' }, { status: 404 });
    return NextResponse.json(school);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch school' }, { status: 500 });
  }
}
