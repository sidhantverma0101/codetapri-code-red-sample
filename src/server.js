import { createServer } from 'node:http';
import { MENU } from './menu.js';
import { receipt } from './receipt.js';
import { closeSession, openSession, whoIs } from './sessions.js';
import { pinFits } from './staff.js';
import { countTry, mayTry } from './tries.js';

const port = Number(process.env.PORT ?? 3000);
const lines = [];

const log = (...words) => console.log(new Date().toTimeString().slice(0, 8), ...words);

const safe = (text) => text.replace(/[&<>"]/g, (c) => '&#' + c.charCodeAt(0) + ';');

const tokenOf = (request) => /(?:^|; )staff=([\w-]+)/.exec(request.headers.cookie ?? '')?.[1];

const staffPart = (staff) => staff
  ? `<p>Signed in as ${safe(staff)}</p>
<form method="post" action="/close"><button>Close the tab</button></form>
<form method="post" action="/sign-out"><button>Sign out</button></form>`
  : `<h2>Staff</h2>
<form method="post" action="/sign-in">
  <label>Staff name <input name="name" required></label>
  <label>PIN <input name="pin" type="password" inputmode="numeric" required></label>
  <button>Sign in</button>
</form>`;

const page = (staff) => `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Tapri Tab</title>
<style>body { font: 18px/1.5 system-ui; max-width: 34rem; margin: 2rem auto; padding: 0 1rem } label { display: block; margin: .6rem 0 } pre { overflow-x: auto }</style>
<h1>Tapri Tab</h1>
<form method="post">
  <label>Name <input name="by" required maxlength="20"></label>
  <label>Item <select name="item">${Object.entries(MENU).map(([id, { name }]) => `<option value="${id}">${name}</option>`).join('')}</select></label>
  <label>How many <input name="quantity" type="number" min="1" max="20" value="1" required></label>
  <button>Add to the tab</button>
</form>
<pre>${safe(receipt(lines))}</pre>
${staffPart(staff)}
</html>`;

function readLine(form) {
  const line = { by: form.get('by')?.trim(), item: form.get('item'), quantity: Number(form.get('quantity')) };
  const fine = line.by && Object.hasOwn(MENU, line.item ?? '') && Number.isInteger(line.quantity) && line.quantity > 0;
  return fine ? line : null;
}

/** Handles the staff buttons. Returns the headers for the way back to the page, or null for anything else. */
function staffAction(url, form, token) {
  if (url === '/sign-in') {
    const name = (form.get('name') ?? '').trim().toLowerCase();
    if (!mayTry(name)) return {};
    const fits = pinFits(name, form.get('pin') ?? '');
    countTry(name, fits);
    log('sign in', name, fits ? 'ok' : 'refused');
    if (!fits) return {};
    return { 'set-cookie': 'staff=' + openSession(name) + '; HttpOnly; SameSite=Strict; Path=/' };
  }
  if (url === '/sign-out') {
    closeSession(token);
    return { 'set-cookie': 'staff=; Max-Age=0; Path=/' };
  }
  if (url === '/close') {
    const staff = whoIs(token);
    log('close the tab', staff ? 'by ' + staff : 'refused, not signed in');
    if (staff) lines.length = 0;
    return {};
  }
  return null;
}

createServer(async (request, response) => {
  if (request.method === 'POST') {
    let body = '';
    for await (const chunk of request) body += chunk;
    const form = new URLSearchParams(body);
    const back = staffAction(request.url, form, tokenOf(request));
    if (back) return response.writeHead(303, { location: '/', ...back }).end();
    const line = readLine(form);
    if (!line) return response.writeHead(400).end('Check the name, the item and how many.');
    lines.push(line);
    return response.writeHead(303, { location: '/' }).end();
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page(whoIs(tokenOf(request))));
}).listen(port, () => console.log('Tapri Tab is open at http://localhost:' + port));
