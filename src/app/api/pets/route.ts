import { getSession } from '@/utils/getSession';
import { NextResponse } from 'next/server';

import { createPet, getPets } from '@/server/pet/pet.service';

export async function POST(request: Request) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'UNAUTHORIZED',
            message: 'Unauthorized',
          },
        },
        { status: 401 },
      );
    }

    const userId = session.user.id;
    const body: unknown = await request.json();

    const result = await createPet(body, userId);

    if (!result.success) {
      return NextResponse.json(result, {
        status: result.error.code === 'VALIDATION_ERROR' ? 400 : 500,
      });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error: unknown) {
    console.error('Create pet error:', error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to create pet.',
        },
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'UNAUTHORIZED',
            message: 'Unauthorized',
          },
        },
        { status: 401 },
      );
    }

    const userId = session.user.id;
    const result = await getPets(userId);

    if (!result.success) {
      return NextResponse.json(result, { status: 500 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    console.error('Get pets error:', error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Failed to retrieve pets.',
        },
      },
      { status: 500 },
    );
  }
}
