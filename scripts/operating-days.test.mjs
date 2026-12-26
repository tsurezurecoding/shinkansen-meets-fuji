import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (name) => fs.readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const context = { window: {} };
vm.createContext(context);
for (const file of ['data/timetable.js', 'train-select.js']) vm.runInContext(read(file), context);
const ROUTE = vm.runInContext(`${read('data.js')}\n;ROUTE;`, context);
const T = context.window.SHINKANSEN_TIMETABLE;
const M = context.window.MADO_TRAIN_SELECT;
const names = (date) => M.trainCandidates(T, ROUTE, 'west', 'Tokyo', date).map((x) => `${x.tr.type} ${x.tr.number}`);

test('year-end extra trains appear only on the days they run', () => {
  const busy = names('2026-12-26');
  for (const train of ['Nozomi 145', 'Nozomi 359', 'Nozomi 363']) assert(busy.includes(train), train);
  assert(!busy.includes('Nozomi 253'));
  const ordinary = names('2027-01-20');
  assert(ordinary.includes('Nozomi 253'));
  for (const train of ['Nozomi 145', 'Nozomi 359', 'Nozomi 363']) assert(!ordinary.includes(train), train);
});

test('a train number uses the timetable of the travel date', () => {
  assert.equal(M.trainOn(T, 'Nozomi', 147, '2026-12-26').destination, 'Hakata');
  const variants = T.trains.filter((t) => t.type === 'Nozomi' && t.number === 147);
  assert(variants.some((t) => t.destination === 'Hiroshima'));
  assert.equal(M.trainOn(T, 'Nozomi', 145, '2027-01-20'), null);
});

test('operating-day lookup covers both ends of the period and nothing outside it', () => {
  const { from, to } = T.operatingPeriod;
  const days = (Date.parse(to) - Date.parse(from)) / 86400000 + 1;
  const make = (bits) => ({ days: bits.padEnd(Math.ceil(days / 4) * 4, '0').match(/.{4}/g).map((b) => parseInt(b, 2).toString(16)).join('') });
  const first = make(`1${'0'.repeat(days - 1)}`);
  const last = make(`${'0'.repeat(days - 1)}1`);
  assert.deepEqual([M.runsOn(T, first, from), M.runsOn(T, first, to)], [true, false]);
  assert.deepEqual([M.runsOn(T, last, from), M.runsOn(T, last, to)], [false, true]);
  assert.equal(M.coversDate(T, '2027-03-13'), false);
  assert.equal(M.runsOn(T, first, '2027-03-13'), true);
});

test('a train that does not run on the travel date never meets the Disney train', () => {
  context.window.ROUTE = ROUTE;
  vm.runInContext(read('sparkling-dreams.js'), context);
  const { calculate } = context.window.SPARKLING_DREAMS_CALCULATOR;
  assert.equal(calculate('2026-12-26', 'east', 'Nozomi-116-east', 'Shin-Osaka').status, 'encounter');
  assert.equal(calculate('2027-01-21', 'east', 'Nozomi-116-east', 'Shin-Osaka').status, 'invalid-train');
});

test('outside the period each train number is listed once', () => {
  for (const date of [null, '2027-03-13', '2026-12-20']) {
    const list = names(date);
    assert.equal(new Set(list).size, list.length);
    assert(list.includes('Nozomi 145'));
  }
});

test('short workings and the January 3 Shin-Yokohama terminus are selectable only at boarding stops', () => {
  const has = (direction, station, date, number) =>
    M.trainCandidates(T, ROUTE, direction, station, date).some(({tr}) => tr.number === number);
  assert.ok(has('west', 'Nagoya', '2026-12-27', 735));
  assert.ok(!has('west', 'Tokyo', '2026-12-27', 735));
  for (const day of ['02','03','04']) {
    assert.equal(has('east', 'Shin-Osaka', '2027-01-'+day, 290), day === '03');
  }
  assert.ok(!has('east', 'Shin-Yokohama', '2027-01-03', 290));
  assert.equal(M.trainOn(T, 'Nozomi', 290, '2027-01-03').destination, 'Shin-Yokohama');
});
