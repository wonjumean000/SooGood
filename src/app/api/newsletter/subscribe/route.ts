import { NextResponse } from 'next/server';

interface NewsletterSubscription {
  email: string;
  corner?: string;
  source?: string;
  subscribedAt: string;
}

// In-memory store for demonstration / Render sandbox
const subscriptions: NewsletterSubscription[] = [
  {
    email: 'demo-curious@kscene.xyz',
    corner: 'food',
    source: 'landing_hero',
    subscribedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, corner = 'food', source = 'feed_banner' } = body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const normalized = email.trim().toLowerCase();
    const existing = subscriptions.find((s) => s.email === normalized);

    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "You're already subscribed to K-Scene Weekly Cheatsheets!",
      });
    }

    const newSub: NewsletterSubscription = {
      email: normalized,
      corner,
      source,
      subscribedAt: new Date().toISOString(),
    };

    subscriptions.unshift(newSub);

    return NextResponse.json({
      ok: true,
      message: 'Welcome to K-Scene Weekly! Your first Korean kitchen cheatsheet is on its way.',
      subscriberCount: subscriptions.length + 1240, // Social proof offset
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: 'Failed to process subscription.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    totalSubscribers: subscriptions.length + 1240,
    recentCount: subscriptions.length,
  });
}
