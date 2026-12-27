// node cdp.mjs: opens a second window from the running app (as invoices do) and prints it.
const list = async () => (await fetch('http://127.0.0.1:9222/json')).json();
const run = (t, expression, wait = true) => new Promise((ok, no) => {
  const w = new WebSocket(t.webSocketDebuggerUrl);
  w.onerror = no;
  w.onopen = () => { w.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, userGesture: true, awaitPromise: true, returnByValue: true } })); if (!wait) setTimeout(ok, 3000); };
  w.onmessage = m => { const d = JSON.parse(m.data); if (d.id === 1) { ok(JSON.stringify(d.result)); w.close(); } };
});
const main = (await list()).find(t => t.type === 'page');
console.log('main', main.url);
console.log(await run(main, `(()=>{const a=document.createElement('a');a.href=location.href;a.target='_blank';document.body.append(a);a.click();return navigator.userAgent})()`));
await new Promise(r => setTimeout(r, 8000));
const pages = (await list()).filter(t => t.type === 'page');
console.log('windows', pages.map(p => p.url));
const second = pages.find(p => p.id !== main.id);
if (!second) { console.log('NO SECOND WINDOW'); process.exit(1); }
console.log(await run(second, `document.title='Invoice test';document.body.innerHTML='<h1>Invoice INV-0001 test</h1><button onclick="window.print()">Print</button>'`));
await run(second, 'setTimeout(()=>window.print(),500)', false);
console.log('print asked'); process.exit(0);
