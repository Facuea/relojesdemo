import assert from 'node:assert/strict';
import { filterWatches } from './filter.js';
import { watches, collections } from './data.js';

assert.equal(filterWatches(watches).length, watches.length);
assert.ok(filterWatches(watches, { material: 'Titanio' }).every((w) => w.material === 'Titanio'));
assert.ok(filterWatches(watches, { max: 10000 }).every((w) => w.price <= 10000));
assert.equal(filterWatches(watches, { collection: 'cronista', material: 'Titanio' }).length, 0);
const asc = filterWatches(watches, { sort: 'asc' });
assert.ok(asc[0].price <= asc.at(-1).price);
assert.equal(watches[0].id, 'meridiano-38', 'sort no muta la lista original');
assert.ok(watches.every((w) => collections.some((c) => c.id === w.collection)));
console.log('filtros OK');
