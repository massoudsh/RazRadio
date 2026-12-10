'use strict';

const archive = document.querySelector('.filters');
const filters = [...archive.querySelectorAll('button[data-filter]')];
const cards = [...document.querySelectorAll('.card[data-kind]')];
const filterStatus = document.querySelector('#filter-status');
const persianNumber = new Intl.NumberFormat('fa-IR');
archive.hidden = false;

for (const button of filters) {
  button.addEventListener('click', () => {
    const kind = button.dataset.filter;
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    let visible = 0;
    for (const card of cards) {
      card.hidden = kind !== 'all' && kind !== card.dataset.kind;
      if (!card.hidden) visible += 1;
    }
    filterStatus.textContent = `${persianNumber.format(visible)} قسمت نمایش داده می‌شود.`;
  });
}

const toggle = document.querySelector('#open-player');
const panel = document.querySelector('#local-player');
const input = document.querySelector('#sound-file');
const audio = document.querySelector('#audio');
const soundStatus = document.querySelector('#sound-status');
let objectUrl;

toggle.hidden = false;
toggle.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  toggle.setAttribute('aria-expanded', String(!panel.hidden));
  if (panel.hidden && objectUrl) audio.pause();
});

function clearAudio() {
  if (!objectUrl) return;
  const previous = objectUrl;
  objectUrl = undefined;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  audio.hidden = true;
  URL.revokeObjectURL(previous);
}

input.addEventListener('change', () => {
  clearAudio();
  const file = input.files[0];
  if (!file) {
    soundStatus.textContent = 'هنوز فایلی انتخاب نشده است.';
    return;
  }
  if (!file.type.startsWith('audio/') && !/\.(m4a|mp3|wav|ogg|aac|flac)$/i.test(file.name)) {
    soundStatus.textContent = 'یک فایل صوتی انتخاب کن.';
    return;
  }
  objectUrl = URL.createObjectURL(file);
  audio.src = objectUrl;
  audio.hidden = false;
  soundStatus.textContent = 'برای شنیدن فایل، دکمهٔ پخش را بزن.';
});

audio.addEventListener('error', () => {
  if (!objectUrl) return;
  soundStatus.textContent = 'این فایل در مرورگر قابل پخش نیست. یک نسخهٔ MP3 یا WAV را امتحان کن.';
});

window.addEventListener('pagehide', (event) => {
  if (!event.persisted) clearAudio();
});
