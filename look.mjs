let t; for (let i = 0; i < 60 && !t; i++) { await new Promise(r => setTimeout(r, 2000)); t = await fetch('http://127.0.0.1:9222/json').then(r => r.json()).then(l => l.find(x => x.type === 'page' && x.url.includes('/desktop/setup'))).catch(() => null); }
if (!t) { console.log('no page'); process.exit(1); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
ws.onmessage = m => { console.log(t.url, JSON.stringify(JSON.parse(m.data).result)); process.exit(0); };
ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { awaitPromise: true, returnByValue: true, expression: `(async()=>({secure:isSecureContext,has:'serial' in navigator,serial:(await navigator.serial.getPorts()).length,usb:(await navigator.usb.getDevices()).map(d=>d.productName),native:!!window.Native}))()` } }));
