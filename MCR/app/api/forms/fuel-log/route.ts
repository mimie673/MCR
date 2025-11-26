import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await prisma.formSubmission.create({
      data: {
        type: 'fuel-log',
        data: body,
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error saving fuel-log form', error);
    return NextResponse.json({ ok: false, error: 'Failed to save form' }, { status: 500 });
  }
}
