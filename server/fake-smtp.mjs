/** A mail server for tests. It accepts one user, keeps what it is sent, and delivers nothing. */
import { createServer } from 'node:net';
import { createServer as createTlsServer } from 'node:tls';

export async function fakeSmtp({ user, pass, tls, port = 0 }) {
  const received = [];
  const talk = (socket) => {
    let buffer = '';
    let mail = null;
    let inData = false;
    let allowed = false;
    const say = (text) => socket.write(`${text}\r\n`);
    socket.on('error', () => {});
    socket.on('data', (chunk) => {
      buffer += chunk;
      for (;;) {
        if (inData) {
          const end = buffer.indexOf('\r\n.\r\n');
          if (end < 0) return;
          received.push({ ...mail, data: buffer.slice(0, end) });
          buffer = buffer.slice(end + 5);
          inData = false;
          say('250 Kept');
          continue;
        }
        const end = buffer.indexOf('\r\n');
        if (end < 0) return;
        const command = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        if (/^(EHLO|HELO)/i.test(command)) say('250-test\r\n250 AUTH PLAIN');
        else if (/^AUTH PLAIN /i.test(command)) {
          const [, name, word] = Buffer.from(command.slice(11), 'base64').toString().split('\0');
          allowed = name === user && word === pass;
          say(allowed ? '235 Welcome' : '535 Wrong user or password');
        } else if (/^MAIL FROM:/i.test(command)) {
          mail = { from: command.slice(10), to: [] };
          say(allowed ? '250 OK' : '530 Sign in first');
        } else if (/^RCPT TO:/i.test(command)) {
          mail.to.push(command.slice(8));
          say('250 OK');
        } else if (/^DATA/i.test(command)) {
          inData = true;
          say('354 Go on');
        } else if (/^QUIT/i.test(command)) {
          say('221 Bye');
          socket.end();
        } else say('250 OK');
      }
    });
    say('220 test');
  };
  const server = tls ? createTlsServer(tls, talk) : createServer(talk);
  await new Promise((ready) => server.listen(port, '127.0.0.1', ready));
  return { port: server.address().port, received, close: () => new Promise((done) => server.close(done)) };
}
