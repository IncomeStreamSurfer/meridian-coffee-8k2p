import type { APIRoute } from 'astro';
import { supabase } from '../../lib/supabase';

export const prerender = false;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  let body: { email?: string } = {};
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const email = (body.email ?? '').trim().toLowerCase();
  if (!emailRe.test(email)) {
    return json({ error: 'Please enter a valid email.' }, 400);
  }

  const { error } = await supabase
    .from('meridian_subscribers')
    .insert({ email, source: 'landing' });

  if (error) {
    // Unique violation = already subscribed. Treat as success.
    if (error.code === '23505') {
      return json({ ok: true, already: true });
    }
    console.error('[subscribe] supabase error', error);
    return json({ error: 'Could not save. Try again shortly.' }, 500);
  }

  return json({ ok: true });
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
