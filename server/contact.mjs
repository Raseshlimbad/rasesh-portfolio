/** Turns a posted contact form into one email. Uses only web standard requests, so any host with Node.js APIs can run it. */
import { createTransport } from 'nodemailer';

const LONGEST = { name: 80, email: 254, website: 200, message: 4000 };
const MOST_BYTES = 20_000;
const MOST_PER_VISITOR = 5;
const WINDOW = 10 * 60_000;

/** One line, without the line breaks and control characters that could add email headers. */
const line = (value, most) =>
  String(value ?? '')
    .replace(/[\p{Cc}\u2028\u2029]+/gu, ' ')
    .trim()
    .slice(0, most);

const isEmail = (text) => /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(text);

async function readText(request) {
  if (Number(request.headers.get('content-length')) > MOST_BYTES) return null;
  const decoder = new TextDecoder();
  let text = '';
  let bytes = 0;
  for await (const chunk of request.body ?? []) {
    bytes += chunk.byteLength;
    if (bytes > MOST_BYTES) return null;
    text += decoder.decode(chunk, { stream: true });
  }
  return text + decoder.decode();
}

function parse(text, type) {
  if (type.includes('application/json')) {
    const data = JSON.parse(text);
    return { ...data, topics: [data?.topics ?? []].flat() };
  }
  const data = new URLSearchParams(text);
  return { ...Object.fromEntries(data), topics: data.getAll('topics') };
}

/** Port 465 is encrypted from the first byte. Any other port has to switch to encryption before signing in. */
export function mailerFrom(env) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT = '465' } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const secure = SMTP_PORT === '465' || env.SMTP_SECURE === 'true';
  return createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure,
    requireTLS: !secure,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

/**
 * Returns a function that answers one request. `visitor` is the address the
 * request came from, used only to slow down anyone who sends too many.
 */
export function contactHandler(env, { mailer = mailerFrom(env), now = Date.now, log = console.error } = {}) {
  const recent = new Map();

  const tooMany = (visitor) => {
    const since = now() - WINDOW;
    for (const [key, times] of recent) if (times.at(-1) < since) recent.delete(key);
    const times = (recent.get(visitor) ?? []).filter((time) => time > since);
    if (times.length >= MOST_PER_VISITOR) return true;
    recent.set(visitor, [...times, now()]);
    return false;
  };

  return async function contact(request, visitor = 'unknown') {
    const wantsPage = !(request.headers.get('content-type') ?? '').includes('application/json');
    const answer = (status, problem) => {
      const headers = { 'Cache-Control': 'no-store' };
      if (wantsPage && status !== 405) {
        return new Response(null, { status: 303, headers: { ...headers, Location: problem ? '/#not-sent' : '/#sent' } });
      }
      return Response.json(problem ? { problem } : { sent: true }, { status, headers });
    };

    if (request.method !== 'POST') return answer(405, 'This address only takes messages from the contact form.');
    const from = request.headers.get('origin');
    if (from && (!URL.canParse(from) || new URL(from).host !== new URL(request.url).host)) {
      return answer(403, 'The message has to come from this website.');
    }

    let form;
    try {
      const text = await readText(request);
      if (text === null) return answer(413, 'The message is too long.');
      form = parse(text, request.headers.get('content-type') ?? '');
    } catch {
      return answer(400, 'The message could not be read.');
    }

    // Filled in by programs only. They are told it worked, so they don't try again.
    if (form.fax) return answer(200);

    const name = line(form.name, LONGEST.name);
    const email = line(form.email, LONGEST.email);
    const website = line(form.website, LONGEST.website);
    const topics = form.topics.slice(0, 12).map((topic) => line(topic, 40));
    const message = String(form.message ?? '').trim().slice(0, LONGEST.message);
    if (!name) return answer(422, 'Please add your name.');
    if (!isEmail(email)) return answer(422, 'That email address does not look right.');
    if (message.length < 10) return answer(422, 'Please write a little more.');
    if (!mailer) return answer(503, 'The form is not connected to an inbox yet.');
    if (tooMany(visitor)) return answer(429, 'That is a lot of messages in a short time.');

    try {
      await mailer.sendMail({
        from: { name: `${name} (website)`, address: env.SMTP_USER },
        to: env.CONTACT_TO || env.SMTP_USER,
        replyTo: { name, address: email },
        subject: `Website enquiry from ${name}`,
        text: [
          message,
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Website: ${website || 'not given'}`,
          `About: ${topics.join(', ') || 'not given'}`,
        ].join('\n'),
      });
      return answer(200);
    } catch (error) {
      // The code is enough to find the fault. The message itself never goes into a log.
      log(`Contact form: the email was not sent (${error.code ?? error.name})`);
      return answer(502, 'The message did not go through.');
    }
  };
}
