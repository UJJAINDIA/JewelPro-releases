const { app, BrowserWindow, session } = require('electron'); const http = require('http');
app.commandLine.appendSwitch('no-sandbox');
app.whenReady().then(() => { const s = http.createServer((q, r) => { r.setHeader('Content-Type', 'text/html'); r.end('<h1>x</h1>'); }).listen(8111, '127.0.0.1', async () => {
  for (const on of [false, true]) {
    if (on) session.defaultSession.setDevicePermissionHandler(({ deviceType, origin }) => { console.log('asked', deviceType, origin); return /^http:\/\/127\.0\.0\.1(:|\/|$)/.test(origin) && ['usb', 'serial'].includes(deviceType); });
    const w = new BrowserWindow({ show: false, webPreferences: { contextIsolation: true } }); await w.loadURL('http://127.0.0.1:8111/');
    console.log(on, await w.webContents.executeJavaScript(`(async()=>{const o={};try{o.usb=(await navigator.usb.getDevices()).map(d=>[d.manufacturerName,d.productName,d.vendorId,d.configurations.flatMap(c=>c.interfaces.map(i=>i.alternate.interfaceClass))])}catch(e){o.usbErr=String(e)};try{o.serial=(await navigator.serial.getPorts()).map(p=>p.getInfo())}catch(e){o.serialErr=String(e)};return JSON.stringify(o)})()`));
  }
  console.log('printers', JSON.stringify(await BrowserWindow.getAllWindows()[0].webContents.getPrintersAsync())); app.exit(0);
}); });
