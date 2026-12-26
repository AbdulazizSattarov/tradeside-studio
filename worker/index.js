// Serves the contact form (POST /api/contact). Everything else is a static file.
const TO = 'zack@tradesidestudio.com';
const FROM = { email: 'website@forms.tradesidestudio.com', name: 'Tradeside website form' };
const LIMITS = { name: 200, email: 254, business: 200, trade: 50, website: 500, message: 5000 };

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== '/api/contact') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
    return contact(request, env);
  },
};

async function contact(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (!(await env.FORM_LIMIT.limit({ key: ip })).success) return reply(request, 429, 'Too many requests. Please try again in a minute.');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, 'The form could not be read.');
  }
  const lead = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = form.get(field);
    lead[field] = typeof value === 'string' ? value.trim().slice(0, max) : '';
  }
  // One line only: these end up in the subject and Reply-To of the alert email.
  for (const field of ['name', 'email', 'business', 'trade', 'website']) lead[field] = lead[field].replace(/\s+/g, ' ');
  if (!lead.name || !lead.business || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(lead.email)) {
    return reply(request, 400, 'Please fill in your name, email and business name.');
  }

  // Hidden field people never see: only bots fill it in. Kept in the database, no alert.
  const isBot = Boolean(form.get('bot-field'));
  const country = request.cf?.country || '';

  // Saving and alerting are independent, so one failing never loses the lead.
  let id = null;
  try {
    const row = await env.DB.prepare(
      'INSERT INTO submissions (name, email, business, trade, website, message, country, is_bot) VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id',
    ).bind(lead.name, lead.email, lead.business, lead.trade, lead.website, lead.message, country, isBot ? 1 : 0).first();
    id = row.id;
  } catch (error) {
    console.error('Saving the submission failed', error);
  }
  if (isBot) return reply(request, 200, 'Thanks! Your request is in.');

  let emailed = false;
  try {
    await env.EMAIL.send({
      to: TO,
      from: FROM,
      replyTo: lead.email,
      subject: `New website request: ${lead.business} (${lead.name})`,
      text: [
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Business: ${lead.business}`,
        `Trade: ${lead.trade || '-'}`,
        `Website: ${lead.website || '-'}`,
        `Country: ${country || '-'}`,
        '',
        lead.message || '(no message)',
        '',
        'Reply to this email to answer them directly.',
      ].join('\n'),
    });
    emailed = true;
  } catch (error) {
    console.error('Sending the alert email failed', error);
  }
  if (id && emailed) {
    await env.DB.prepare('UPDATE submissions SET emailed = 1 WHERE id = ?').bind(id).run().catch((error) => console.error(error));
  }
  if (!id && !emailed) return reply(request, 500, 'Sorry, the form could not send right now.');
  return reply(request, 200, 'Thanks! Your request is in. Expect your free mock-up within 48 hours.');
}

// The page's script asks for JSON; a browser without JavaScript gets a small page.
function reply(request, status, message) {
  if ((request.headers.get('accept') || '').includes('application/json')) {
    return Response.json({ ok: status < 400, message }, { status });
  }
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Tradeside Studio</title><body style="font:18px/1.5 system-ui;max-width:34rem;margin:20vh auto;padding:0 1.5rem"><p>${message}</p><p><a href="/">Back to the site</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}
