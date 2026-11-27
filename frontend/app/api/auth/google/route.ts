import { getOAuth2Client, SCOPES } from '@/lib/googleAuth';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const uid = searchParams.get('uid');

  if (!uid) {
    return NextResponse.json({ error: 'User UID is required' }, { status: 400 });
  }

  const client = getOAuth2Client(origin);
  const url = client.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
    prompt: 'consent',
    state: uid, // Pass UID as state to retrieve it in the callback
  });

  return NextResponse.redirect(url);
}
