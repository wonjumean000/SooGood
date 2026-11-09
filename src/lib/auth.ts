/**
 * Demo session / RBAC guard for the sample-data sandbox.
 *
 * What this is:
 * - The Demo Role Switcher writes an httpOnly cookie via POST /api/session (sandbox only, DEMO_MODE != "false").
 * - The cookie value is HMAC-signed (soo_role = "<role>.<hmac>"), so a role can only be obtained
 *   through the demo endpoint - a hand-forged "soo_role=admin" cookie is rejected even in demo mode.
 * - Every protected route handler calls requireRole(); the seller guard additionally binds to the vendor id,
 *   so a seller can only read/modify records they own (docs/04 §3.3).
 *
 * What this is NOT:
 * - This is not production authentication. Demo roles are self-selected sample sessions over sample data.
 *   With DEMO_MODE=false the switcher is disabled and there is intentionally no login at all -
 *   real onboarding (accounts, identity) is a separate, future scope (docs/04 §3).
 */
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { DEMO_VENDOR_ID, DEMO_VENDOR_NAME } from './seed';
import { Role, ROLES } from './types';

export const ROLE_COOKIE = 'soo_role';

export const demoEnabled = () => process.env.DEMO_MODE !== 'false';

/**
 * Secret used to sign demo role cookies. Set DEMO_SECRET in the environment for stable sessions;
 * otherwise a random per-boot secret is used (cookies invalidate on restart - acceptable for a demo,
 * and it means no secret ever ships in the repo).
 */
const SECRET = process.env.DEMO_SECRET || randomBytes(32).toString('hex');

export interface Session {
  role: Role;
  vendorId?: string;
  vendorName?: string;
  name: string;
}

export function signRole(role: Role): string {
  const sig = createHmac('sha256', SECRET).update(`soogood-demo:${role}`).digest('hex');
  return `${role}.${sig}`;
}

function verifySignedRole(raw: string | undefined): Role | null {
  if (!raw) return null;
  const i = raw.indexOf('.');
  if (i <= 0) return null;
  const role = raw.slice(0, i) as Role;
  if (!ROLES.includes(role)) return null;
  const expected = Buffer.from(signRole(role));
  const actual = Buffer.from(raw);
  if (expected.length !== actual.length) return null;
  return timingSafeEqual(expected, actual) ? role : null;
}

export function getSession(req: NextRequest): Session {
  const signed = req.cookies.get(ROLE_COOKIE)?.value;
  const role: Role = (demoEnabled() && verifySignedRole(signed)) || 'consumer';
  if (role === 'seller') return { role, vendorId: DEMO_VENDOR_ID, vendorName: DEMO_VENDOR_NAME, name: DEMO_VENDOR_NAME };
  if (role === 'admin') return { role, name: 'Demo Operator (Admin)' };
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
