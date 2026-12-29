import { createServer } from 'node:http';
import { billTotal, lineTotal } from './bill.js';
import { MENU } from './menu.js';
import { receipt, rupees } from './receipt.js';

const port = Number(process.env.PORT ?? 3000);
const lines = [];

const safe = (text) => text.replace(/[&<>"]/g, (c) => '&#' + c.charCodeAt(0) + ';');

const page = () => `<!doctype html>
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
  <label>Shared by, with commas <input name="sharedBy" maxlength="120" placeholder="Asha, Ravi"></label>
  <button>Add to the tab</button>
</form>
<pre>${safe(receipt(lines))}</pre>
</html>`;

function readLine(form) {
  const line = { by: form.get('by')?.trim(), item: form.get('item'), quantity: Number(form.get('quantity')) };
  const names = [...new Set((form.get('sharedBy') ?? '').split(',').map((name) => name.trim()).filter(Boolean))];
  if (names.length) line.sharedBy = names;
  const fine = line.by && Object.hasOwn(MENU, line.item ?? '') && Number.isInteger(line.quantity) && line.quantity > 0;
  return fine ? line : null;
}

createServer(async (request, response) => {
  if (request.method === 'POST') {
    let body = '';
    for await (const chunk of request) body += chunk;
    const line = readLine(new URLSearchParams(body));
    if (!line) return response.writeHead(400).end('Check the name, the item and how many.');
    lines.push(line);
    console.log('added', line.quantity, line.item, 'by', line.by, rupees(lineTotal(line)), 'bill', rupees(billTotal(lines)));
    return response.writeHead(303, { location: '/' }).end();
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page());
}).listen(port, () => console.log('Tapri Tab is open at http://localhost:' + port));
