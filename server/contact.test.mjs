import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createTransport } from 'nodemailer';
import { contactHandler } from './contact.mjs';
import { fakeSmtp } from './fake-smtp.mjs';

const env = { SMTP_USER: 'site@example.com', CONTACT_TO: 'inbox@example.com' };
const good = { name: 'Asha', email: 'asha@example.com', website: 'example.com', message: 'I sell tea and need help.' };

let server;
let mailer;
const mailerWith = (pass) =>
  createTransport({ host: '127.0.0.1', port: server.port, ignoreTLS: true, auth: { user: 'site@example.com', pass } });

before(async () => {
  server = await fakeSmtp({ user: 'site@example.com', pass: 'test-only' });
  mailer = mailerWith('test-only');
});
after(() => server.close());

const post = (data, { type = 'application/json', headers = {} } = {}) =>
  new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': type, ...headers },
    body: type === 'application/json' ? JSON.stringify(data) : new URLSearchParams(data),
  });

test('sends one email that can be answered directly', async () => {
  const answer = await contactHandler(env, { mailer })(post({ ...good, topics: ['Technical SEO', 'Email marketing'] }));
  assert.equal(answer.status, 200);
  const mail = server.received.at(-1);
  assert.match(mail.from, /site@example\.com/);
  assert.deepEqual(mail.to, ['<inbox@example.com>']);
  assert.match(mail.data, /^Reply-To: Asha <asha@example\.com>/m);
  assert.match(mail.data, /I sell tea and need help\./);
  assert.match(mail.data, /Technical SEO, Email marketing/);
});

test('a name can not add headers', async () => {
  const name = 'Asha\r\nBcc: everyone@example.com';
  await contactHandler(env, { mailer })(post({ ...good, name }));
  const mail = server.received.at(-1);
  assert.deepEqual(mail.to, ['<inbox@example.com>']);
  assert.doesNotMatch(mail.data, /^Bcc:/im);
});

test('works for a browser without scripts', async () => {
  const contact = contactHandler(env, { mailer });
  const type = 'application/x-www-form-urlencoded';
  const sent = await contact(post(good, { type }));
  assert.equal(sent.status, 303);
  assert.equal(sent.headers.get('location'), '/#sent');
  const refused = await contact(post({ ...good, email: 'nothing' }, { type }));
  assert.equal(refused.headers.get('location'), '/#not-sent');
});

test('refuses what it should', async () => {
  const contact = contactHandler(env, { mailer });
  const count = server.received.length;
  assert.equal((await contact(post({ ...good, email: 'a@b' }))).status, 422);
  assert.equal((await contact(post({ ...good, name: ' ' }))).status, 422);
  assert.equal((await contact(post({ ...good, message: 'hi' }))).status, 422);
  assert.equal((await contact(post({ ...good, message: 'x'.repeat(30_000) }))).status, 413);
  assert.equal((await contact(post(good, { headers: { Origin: 'https://elsewhere.test' } }))).status, 403);
  assert.equal((await contact(new Request('https://site.test/api/contact'))).status, 405);
  const broken = new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{',
  });
  assert.equal((await contact(broken)).status, 400);
  assert.equal((await contact(post({ ...good, fax: 'spam' }))).status, 200);
  assert.equal(server.received.length, count, 'none of these may send an email');
});

test('slows down one visitor, not the others', async () => {
  let time = 0;
  const contact = contactHandler(env, { mailer, now: () => time });
  for (let index = 0; index < 5; index++) assert.equal((await contact(post(good), 'a')).status, 200);
  assert.equal((await contact(post(good), 'a')).status, 429);
  assert.equal((await contact(post(good), 'b')).status, 200);
  time += 11 * 60_000;
  assert.equal((await contact(post(good), 'a')).status, 200);
});

test('says so when the inbox is missing or refuses the password', async () => {
  assert.equal((await contactHandler({})(post(good))).status, 503);
  const logged = [];
  const contact = contactHandler(env, { mailer: mailerWith('wrong'), log: (text) => logged.push(text) });
  assert.equal((await contact(post(good))).status, 502);
  assert.deepEqual(logged, ['Contact form: the email was not sent (EAUTH)']);
});
