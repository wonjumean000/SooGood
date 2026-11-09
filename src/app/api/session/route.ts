import { NextRequest, NextResponse } from 'next/server';
import { demoEnabled, getSession, ROLE_COOKIE, signRole } from '@/lib/auth';
import { ROLES, Role } from '@/lib/types';

export const dynamic = 'force-dynamic';

export function GET(req: NextRequest) {
  return NextResponse.json({ session: getSession(req), demoEnabled: demoEnabled() });
}

/** Demo Role Switcher: toggles the MOCK session cookie (sandbox only). */
export async function POST(req: NextRequest) {
  if (!demoEnabled()) return NextResponse.json({ error: 'demo_disabled' }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { role?: Role };
  if (!body.role || !ROLES.includes(body.role)) return NextResponse.json({ error: 'invalid_role' }, { status: 400 });
  const res = NextResponse.json({ ok: true, role: body.role });
  res.cookies.set(ROLE_COOKIE, signRole(body.role), { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 8 });
  return res;
}
