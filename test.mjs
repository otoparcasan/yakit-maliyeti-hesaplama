import test from 'node:test';
import assert from 'node:assert/strict';
import { yakit, sayi } from './hesap.js';

test('yakıt', () => {
  const r = yakit({ km: 450, tuketim: 6, fiyat: 50, kisi: 3, donus: true });
  assert.deepEqual([r.km, r.litre, r.tutar, r.kisiBasi], [900, 54, 2700, 900]);
  assert.equal(yakit({ km: 0, tuketim: 6, fiyat: 50 }), null);
  assert.equal(sayi('6,5'), 6.5);
});
