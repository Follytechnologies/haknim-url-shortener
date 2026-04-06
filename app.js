'use strict';

// ─── Uses TinyURL API (free, no key, CORS-friendly via proxy) ─────────────────
// Falls back to is.gd which also has no key and allows CORS
const APIS = [
  url => `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`,
  url => `https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`,
];

// ─── State ────────────────────────────────────────────────────────────────────
let history = JSON.parse(localStorage.getItem('snip_history') || '[]');

// ─── DOM ──────────────────────────────────────────────────────────────────────
const urlInput     = document.getElementById('urlInput');
const shortenBtn   = document.getElementById('shortenBtn');
const btnText      = document.getElementById('btnText');
const btnSpinner   = document.getElementById('btnSpinner');
const errorMsg     = document.getElementById('errorMsg');
const resultBox    = document.getElementById('resultBox');
const resultLink   = document.getElementById('resultLink');
const resultOrig   = document.getElementById('resultOriginal');
const copyBtn      = document.getElementById('copyBtn');
const histSection  = document.getElementById('historySection');
const histList     = document.getElementById('historyList');
const clearHistBtn = document.getElementById('clearHistoryBtn');
const statsRow     = document.getElementById('statsRow');

// ─── Shorten ──────────────────────────────────────────────────────────────────
async function shorten() {
  const url = urlInput.value.trim();
  if (!url) { showError('Please enter a URL.'); return; }
  if (!isValidUrl(url)) { showError('Please enter a valid URL starting with http:// or https://'); return; }

  setLoading(true);
  hideError();

  let shortUrl = null;

  for (const api of APIS) {
    try {
      const res  = await fetch(api(url));
      const text = (await res.text()).trim();
      if (text.startsWith('http')) { shortUrl = text; break; }
    } catch {}
  }

  setLoading(false);

  if (!shortUrl) {
    showError('Could not shorten URL. Both APIs failed — check your internet connection.');
    return;
  }

  showResult(url, shortUrl);
  saveHistory(url, shortUrl);
  renderHistory();
  updateStats();
}

function isValidUrl(str) {
  try { const u = new URL(str); return u.protocol === 'http:' || u.protocol === 'https:'; }
  catch { return false; }
}

function setLoading(state) {
  shortenBtn.disabled    = state;
  btnText.style.display  = state ? 'none' : 'inline';
  btnSpinner.style.display = state ? 'block' : 'none';
}

function showError(msg) { errorMsg.textContent = msg; errorMsg.style.display = 'block'; }
function hideError()    { errorMsg.style.display = 'none'; }

// ─── Show Result ──────────────────────────────────────────────────────────────
function showResult(original, short) {
  resultLink.href        = short;
  resultLink.textContent = short;
  resultOrig.textContent = original.length > 60 ? original.slice(0,60) + '…' : original;
  resultBox.style.display = 'flex';
  copyBtn.textContent    = 'Copy';
  copyBtn.classList.remove('copied');
  generateQR(short);
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ─── Copy ─────────────────────────────────────────────────────────────────────
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(resultLink.href).then(() => {
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    setTimeout(() => { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('copied'); }, 2000);
  });
});

// ─── QR Code (Canvas drawn manually) ─────────────────────────────────────────
function generateQR(url) {
  // Use a free QR API that returns an image
  const qrWrap = document.getElementById('qrWrap');
  const img    = document.createElement('img');
  img.src      = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(url)}`;
  img.width    = 80; img.height = 80;
  img.alt      = 'QR Code';
  qrWrap.innerHTML = '';
  qrWrap.appendChild(img);
}

// ─── History ──────────────────────────────────────────────────────────────────
function saveHistory(original, short) {
  history.unshift({ original, short, date: new Date().toLocaleDateString(), ts: Date.now() });
  if (history.length > 20) history = history.slice(0, 20);
  localStorage.setItem('snip_history', JSON.stringify(history));
}

function renderHistory() {
  if (!history.length) { histSection.style.display = 'none'; statsRow.style.display = 'none'; return; }
  histSection.style.display = 'block';
  statsRow.style.display    = 'grid';

  histList.innerHTML = history.slice(0, 10).map((item, i) => `
    <div class="history-item">
      <a class="hi-short" href="${item.short}" target="_blank" rel="noopener">${item.short}</a>
      <span class="hi-original" title="${item.original}">${item.original}</span>
      <span class="hi-date">${item.date}</span>
      <button class="hi-copy" data-i="${i}">Copy</button>
    </div>
  `).join('');

  histList.querySelectorAll('.hi-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(history[+btn.dataset.i].short);
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 1500);
    });
  });
}

function updateStats() {
  const today = new Date().toLocaleDateString();
  const todayCount = history.filter(h => h.date === today).length;
  const savedChars = history.reduce((s, h) => s + Math.max(0, h.original.length - h.short.length), 0);
  document.getElementById('statTotal').textContent = history.length;
  document.getElementById('statToday').textContent = todayCount;
  document.getElementById('statSaved').textContent = savedChars;
}

clearHistBtn.addEventListener('click', () => {
  if (!confirm('Clear all link history?')) return;
  history = [];
  localStorage.removeItem('snip_history');
  histList.innerHTML = '';
  histSection.style.display = 'none';
  statsRow.style.display    = 'none';
  resultBox.style.display   = 'none';
});

// ─── Events ───────────────────────────────────────────────────────────────────
shortenBtn.addEventListener('click', shorten);
urlInput.addEventListener('keydown', e => { if (e.key === 'Enter') shorten(); });
urlInput.addEventListener('input', hideError);

// ─── Init ─────────────────────────────────────────────────────────────────────
renderHistory();
updateStats();
