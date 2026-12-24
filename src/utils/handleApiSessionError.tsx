import { NextResponse } from 'next/server';

export default function handleApiSessionError() {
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
