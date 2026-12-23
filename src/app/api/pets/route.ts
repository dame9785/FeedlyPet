import { getSession } from '@/utils/getSession';
import { NextResponse } from 'next/server';

import { createPet } from '@/server/pet/pet.service';

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    const body: unknown = await request.json();

    const pet = await createPet(body, userId);

    return NextResponse.json({ message: 'Pet created successfully', data: pet }, { status: 201 });
  } catch (error: unknown) {
    console.error('Create pet error:', error);

    return NextResponse.json({ message: 'Failed to create pet' }, { status: 500 });
  }
}
