// QA only: isolate all student data and block external requests/sync.
const { chromium } = require('playwright');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
async function withBrowser(fn) {
  const dir = path.resolve(process.env.DURU_DIST || path.join(__dirname, '../dist'));
  const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const file = path.resolve(dir, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(dir + path.sep)) { res.writeHead(403); return res.end(); }
    try {
      const bytes = fs.readFileSync(file);
      res.setHeader('Content-Type', file.endsWith('.js') ? 'application/javascript' : file.endsWith('.html') ? 'text/html' : 'application/octet-stream');
      res.end(bytes);
    } catch { res.writeHead(404); res.end(); }
  }).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {}), args:['--no-sandbox']});
    const page = await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
    const errors = [];
    await page.route('**/*', route => route.request().url().startsWith(url+'/') ? route.continue() : route.abort());
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', d => d.type()==='confirm' ? d.accept() : d.dismiss());
    await page.goto(url, {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => !!window.__DURU_STAGED_V6673__);
    await fn(page);
    if (errors.length) throw Error(errors.join('\n'));
  } finally { await browser?.close(); server.close(); }
}
module.exports={withBrowser};
