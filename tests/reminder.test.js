const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../www/index.html'), 'utf8');
const window = {};
new Function('window', html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])(window);
const plan = window.Core.planReminders;
const pagi = new Date(2026, 11, 25, 8, 0), malam = new Date(2026, 11, 25, 21, 0);

test('menjadwalkan 30 hari ke depan pada jam pilihan', () => {
  const r = plan(pagi, 20, false);
  assert.strictEqual(r.length, 30);
  assert.deepStrictEqual([r[0].at.getDate(), r[0].at.getHours(), r[0].at.getMinutes()], [25, 20, 0]);
  assert.deepStrictEqual([r[29].at.getMonth(), r[29].at.getDate()], [0, 23]);
});
test('hari ini dilewati bila sudah mencatat', () => {
  const r = plan(pagi, 20, true);
  assert.strictEqual(r.length, 29);
  assert.strictEqual(r[0].at.getDate(), 26);
});
test('jam yang sudah lewat tidak dijadwalkan', () => {
  assert.strictEqual(plan(malam, 20, false)[0].at.getDate(), 26);
});
test('id unik dan berada di rentang yang dibatalkan', () => {
  const ids = plan(pagi, 20, false).map(n => n.id);
  assert.strictEqual(new Set(ids).size, 30);
  assert.ok(ids.every(i => i >= 100 && i < 130));
});
test('kalimat bervariasi dan tetap sama untuk tanggal yang sama', () => {
  const a = plan(pagi, 20, false), b = plan(pagi, 20, true);
  a.slice(0, 7).reduce((prev, n) => { assert.notStrictEqual(n.body, prev); return n.body; }, '');
  assert.strictEqual(a[1].body, b[0].body);
});
test('pengingat terakhir memberi tahu bahwa jadwal akan berhenti', () => {
  assert.match(plan(pagi, 20, false)[29].body, /Buka aplikasi/);
});
