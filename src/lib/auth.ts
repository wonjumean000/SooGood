/**
 * Mock session / RBAC guard.
 * - The Demo Role Switcher writes an httpOnly cookie via POST /api/session (sandbox only, DEMO_MODE != "false").
 * - Every protected route handler calls requireRole(); the seller guard additionally binds to the vendor id,
 *   so a seller can only read/modify records they own (docs/04 §3.3).
 */
import { NextRequest, NextResponse } from 'next/server';
import { DEMO_VENDOR_ID, DEMO_VENDOR_NAME } from './seed';
import { Role, ROLES } from './types';

export const ROLE_COOKIE = 'soo_role';

export const demoEnabled = () => process.env.DEMO_MODE !== 'false';

export interface Session {
  role: Role;
  vendorId?: string;
  vendorName?: string;
  name: string;
}

export function getSession(req: NextRequest): Session {
  const raw = req.cookies.get(ROLE_COOKIE)?.value as Role | undefined;
  const role: Role = raw && ROLES.includes(raw) && demoEnabled() ? raw : 'consumer';
  if (role === 'seller') return { role, vendorId: DEMO_VENDOR_ID, vendorName: DEMO_VENDOR_NAME, name: DEMO_VENDOR_NAME };
  if (role === 'admin') return { role, name: 'Soo (Admin / Creator)' };
  return { role, name: 'Guest Shopper' };
}

export function requireRole(req: NextRequest, ...allowed: Role[]): { session: Session; error?: undefined } | { session?: undefined; error: NextResponse } {
  const session = getSession(req);
  if (!allowed.includes(session.role)) {
    return {
      error: NextResponse.json({ error: 'forbidden', message: `This action requires role: ${allowed.join(' / ')}. Current: ${session.role}.` }, { status: 403 }),
    };
  }
  return { session };
}
