import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const {chromium} = await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE || '/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const base = process.env.HAIXU_TEST_URL || 'http://127.0.0.1:8780';
const browser = await chromium.launch({executablePath:process.env.HAIXU_CHROME || '/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page = await browser.newPage();
 const errors = [];
 page.on('pageerror', error => errors.push(String(error)));
 await page.goto(base + '/bridge-fire-r83.html');
 assert.equal(await page.locator('#fireCoverage tbody tr').count(), 78);
 await page.locator('#fireTower').selectOption('LINK');
 assert.equal(await page.locator('#fireCoverage tbody tr:visible').count(), 2);
 await page.locator('#fireSearch').fill('22');
 assert.equal(await page.locator('#fireCoverage tbody tr:visible').count(), 1);
 assert.match(await page.locator('#fireCoverage tbody tr:visible').innerText(), /link22/);
 assert.equal(await page.locator('#fireCount').innerText(), '显示 1 / 78 条');
 await page.locator('#fireTower').selectOption('A2');
 assert.equal(await page.locator('#fireCoverage tbody tr:visible').count(), 1);
 assert.match(await page.locator('#fireCoverage tbody tr:visible').innerText(), /a2f22/);
 assert.deepEqual(errors, []);
 console.log(JSON.stringify({passed:true,records:78,bridgeFilter:2,selectedFloor:'a2f22',errors}));
} finally {
 await browser.close();
}
