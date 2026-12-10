'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function element(properties = {}) {
  const callbacks = {};
  return Object.assign({
    hidden: true, attrs: {}, pauses: 0,
    addEventListener(name, callback) { callbacks[name] = callback; },
    trigger(name, event) { callbacks[name](event); },
    setAttribute(name, value) { this.attrs[name] = value; },
    removeAttribute(name) { delete this[name]; },
    pause() { this.pauses += 1; },
    load() {},
  }, properties);
}

const filters = ['all', 'story', 'talk'].map(filter => element({dataset: {filter}}));
const cards = ['story', 'talk', 'story', 'talk'].map(kind => element({dataset: {kind}}));
const archive = element({querySelectorAll: () => filters});
const filterStatus = element();
const toggle = element();
const panel = element();
const input = element({files: []});
const audio = element();
const soundStatus = element();
const window = element();
const selectors = {'.filters': archive, '#filter-status': filterStatus, '#open-player': toggle,
  '#local-player': panel, '#sound-file': input, '#audio': audio, '#sound-status': soundStatus};
const revoked = [];
let created = 0;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'preview.js'), 'utf8'), {
  document: {querySelector: selector => selectors[selector], querySelectorAll: () => cards},
  URL: {createObjectURL: () => `blob:${++created}`, revokeObjectURL: url => revoked.push(url)}, window,
});

assert.equal(archive.hidden, false);
filters[1].trigger('click');
assert.deepEqual(cards.map(card => card.hidden), [false, true, false, true]);
assert.equal(filters[1].attrs['aria-pressed'], 'true');
assert.match(filterStatus.textContent, /۲/);
filters[2].trigger('click');
assert.deepEqual(cards.map(card => card.hidden), [true, false, true, false]);
filters[0].trigger('click');
assert.ok(cards.every(card => !card.hidden));
assert.match(filterStatus.textContent, /۴/);

toggle.trigger('click');
assert.equal(panel.hidden, false);
assert.equal(toggle.attrs['aria-expanded'], 'true');
input.files = [{name: 'notes.txt', type: 'text/plain'}];
input.trigger('change');
assert.equal(created, 0);
input.files = [{name: 'trailer.m4a', type: ''}];
input.trigger('change');
assert.equal(audio.src, 'blob:1');
assert.equal(audio.hidden, false);
audio.trigger('error');
assert.match(soundStatus.textContent, /MP3/);
toggle.trigger('click');
assert.equal(audio.pauses, 1);
assert.equal(panel.hidden, true);
input.files = [{name: 'next.wav', type: 'audio/wav'}];
input.trigger('change');
assert.deepEqual(revoked, ['blob:1']);
assert.equal(audio.src, 'blob:2');
window.trigger('pagehide', {persisted: true});
assert.equal(audio.src, 'blob:2');
window.trigger('pagehide', {persisted: false});
assert.deepEqual(revoked, ['blob:1', 'blob:2']);
assert.equal(audio.hidden, true);
console.log('فیلترها، کنترل پلیر و آزادسازی نشانی فایل محلی بررسی شدند.');
