/* ═══════════════════════════════════════════════════════════
   ThinkSphere Academy Daiwal — app.js
   Advanced Question Paper Generator System
═══════════════════════════════════════════════════════════ */

'use strict';

/* ── State ── */
const state = {
  currentClass:   '10',
  currentSubject: 'English',
  mcqs:   [],
  shorts: [],
  longs:  [],
  mcqCounter:   0,
  shortCounter: 0,
  longCounter:  0
};

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initClassTabs();
  initSubjectTabs();

  // Default date
  const d = document.getElementById('paperDate');
  if (d) d.value = new Date().toISOString().split('T')[0];

  // Seed one of each question by default
  addMCQ();
  addShortQ();
  addLongQ();

  // Auto-preview on any input change (debounced)
  document.body.addEventListener('input', debounce(generatePreview, 600));
});

/* ── Debounce ── */
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/* ═══════════════════════════════════════
   TAB LOGIC
═══════════════════════════════════════ */
function initClassTabs() {
  document.querySelectorAll('.class-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.class-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentClass = btn.dataset.class;
      generatePreview();
      animateTabSwitch();
    });
  });
}

function initSubjectTabs() {
  document.querySelectorAll('.subject-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subject-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentSubject = btn.dataset.subject;
      generatePreview();
      animateTabSwitch();
    });
  });
}

function animateTabSwitch() {
  const ws = document.querySelector('.workspace-grid');
  if (!ws) return;
  ws.style.opacity = '0';
  ws.style.transform = 'translateY(8px)';
  ws.style.transition = 'opacity .25s, transform .25s';
  setTimeout(() => {
    ws.style.opacity = '1';
    ws.style.transform = 'translateY(0)';
  }, 50);
}

/* ═══════════════════════════════════════
   ADD / REMOVE QUESTIONS
═══════════════════════════════════════ */

/* ── MCQ ── */
function addMCQ() {
  state.mcqCounter++;
  const id = 'mcq_' + state.mcqCounter;
  state.mcqs.push(id);

  const n = state.mcqs.indexOf(id) + 1;
  const div = document.createElement('div');
  div.className = 'mcq-item';
  div.id = id;

  div.innerHTML = `
    <div class="mcq-item-header">
      <div class="q-num" id="${id}_num">${n}</div>
      <textarea rows="2" id="${id}_q" placeholder="Type your MCQ question here…" aria-label="MCQ Question ${n}"></textarea>
      <button class="btn-remove" onclick="removeMCQ('${id}')" title="Remove this MCQ" aria-label="Remove MCQ ${n}">✕</button>
    </div>
    <div class="mcq-options">
      ${['A','B','C','D'].map(l => `
      <div class="mcq-option">
        <div class="opt-letter">${l}</div>
        <input type="text" id="${id}_opt${l}" placeholder="Option ${l}" aria-label="Option ${l} for MCQ ${n}" />
        <input type="radio" name="${id}_correct" value="${l}" id="${id}_rad${l}" aria-label="Mark option ${l} as correct" />
        <label class="opt-correct-label" for="${id}_rad${l}">✓</label>
      </div>`).join('')}
    </div>
  `;

  document.getElementById('mcqList').appendChild(div);
  renumberMCQs();
}

function removeMCQ(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.animation = 'slideOut .25s ease forwards';
    setTimeout(() => {
      el.remove();
      state.mcqs = state.mcqs.filter(x => x !== id);
      renumberMCQs();
      generatePreview();
    }, 250);
  }
}

function renumberMCQs() {
  state.mcqs.forEach((id, i) => {
    const numEl = document.getElementById(id + '_num');
    if (numEl) numEl.textContent = i + 1;
  });
}

/* ── Short Questions ── */
function addShortQ() {
  state.shortCounter++;
  const id = 'short_' + state.shortCounter;
  state.shorts.push(id);

  const n = state.shorts.indexOf(id) + 1;
  const div = document.createElement('div');
  div.className = 'short-item';
  div.id = id;

  div.innerHTML = `
    <div class="q-num" id="${id}_num">${n}</div>
    <textarea rows="2" id="${id}_q" placeholder="Type short question ${n} here…" aria-label="Short Question ${n}"></textarea>
    <button class="btn-remove" onclick="removeShortQ('${id}')" title="Remove" aria-label="Remove Short Q ${n}">✕</button>
  `;

  document.getElementById('shortList').appendChild(div);
  renumberShorts();
}

function removeShortQ(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.animation = 'slideOut .25s ease forwards';
    setTimeout(() => {
      el.remove();
      state.shorts = state.shorts.filter(x => x !== id);
      renumberShorts();
      generatePreview();
    }, 250);
  }
}

function renumberShorts() {
  state.shorts.forEach((id, i) => {
    const numEl = document.getElementById(id + '_num');
    if (numEl) numEl.textContent = i + 1;
  });
}

/* ── Long Questions ── */
function addLongQ() {
  state.longCounter++;
  const id = 'long_' + state.longCounter;
  state.longs.push(id);

  const n = state.longs.indexOf(id) + 1;
  const div = document.createElement('div');
  div.className = 'long-item';
  div.id = id;

  div.innerHTML = `
    <div class="q-num" id="${id}_num">${n}</div>
    <textarea rows="3" id="${id}_q" placeholder="Type long/essay question ${n} here…" aria-label="Long Question ${n}"></textarea>
    <button class="btn-remove" onclick="removeLongQ('${id}')" title="Remove" aria-label="Remove Long Q ${n}">✕</button>
  `;

  document.getElementById('longList').appendChild(div);
  renumberLongs();
}

function removeLongQ(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.animation = 'slideOut .25s ease forwards';
    setTimeout(() => {
      el.remove();
      state.longs = state.longs.filter(x => x !== id);
      renumberLongs();
      generatePreview();
    }, 250);
  }
}

function renumberLongs() {
  state.longs.forEach((id, i) => {
    const numEl = document.getElementById(id + '_num');
    if (numEl) numEl.textContent = i + 1;
  });
}

/* ── Slide-out keyframe (programmatic) ── */
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
@keyframes slideOut {
  from { opacity:1; transform:translateX(0); }
  to   { opacity:0; transform:translateX(20px); }
}`;
document.head.appendChild(slideOutStyle);

/* ═══════════════════════════════════════
   GET PAPER DATA
═══════════════════════════════════════ */
function getPaperData() {
  const title     = (document.getElementById('paperTitle')?.value || '').trim();
  const dateRaw   = document.getElementById('paperDate')?.value || '';
  const timeAllwd = (document.getElementById('paperTime')?.value || '').trim();
  const totalMark = (document.getElementById('paperMarks')?.value || '').trim();
  const instruct  = (document.getElementById('paperInstructions')?.value || '').trim();
  const mcqM      = (document.getElementById('mcqMarks')?.value || '15').trim();
  const shortM    = (document.getElementById('shortMarks')?.value || '24').trim();
  const longM     = (document.getElementById('longMarks')?.value || '36').trim();

  // Format date
  let dateStr = '';
  if (dateRaw) {
    const dt = new Date(dateRaw + 'T12:00:00');
    dateStr = dt.toLocaleDateString('en-PK', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  // MCQs
  const mcqs = state.mcqs.map((id, i) => {
    const q = (document.getElementById(id + '_q')?.value || '').trim();
    const opts = {};
    ['A','B','C','D'].forEach(l => {
      opts[l] = (document.getElementById(id + '_opt' + l)?.value || '').trim();
    });
    const correct = document.querySelector(`input[name="${id}_correct"]:checked`)?.value || '';
    return { num: i + 1, q, opts, correct };
  }).filter(x => x.q);

  // Short Qs
  const shorts = state.shorts.map((id, i) => {
    const q = (document.getElementById(id + '_q')?.value || '').trim();
    return { num: i + 1, q };
  }).filter(x => x.q);

  // Long Qs
  const longs = state.longs.map((id, i) => {
    const q = (document.getElementById(id + '_q')?.value || '').trim();
    return { num: i + 1, q };
  }).filter(x => x.q);

  return {
    title, dateStr, timeAllwd, totalMark, instruct,
    mcqM, shortM, longM,
    cls: state.currentClass,
    sub: state.currentSubject,
    mcqs, shorts, longs
  };
}

/* ═══════════════════════════════════════
   GENERATE PREVIEW
═══════════════════════════════════════ */
function generatePreview() {
  const data = getPaperData();
  const a4 = document.getElementById('a4Page');
  if (!a4) return;

  const totalMarks = data.totalMark ||
    (parseInt(data.mcqM||0) + parseInt(data.shortM||0) + parseInt(data.longM||0));

  a4.innerHTML = buildPaperHTML(data, totalMarks);
}

function buildPaperHTML(d, totalMarks) {
  /* ── Header ── */
  let html = `
  <div class="paper-header">
    <div class="paper-academy-name">ThinkSphere Academy Daiwal</div>
    <div class="paper-academy-sub">
      Principal: Amjad Hussain &nbsp;|&nbsp;
      WhatsApp: 0300-6008949 &nbsp;|&nbsp;
      Email: moiz3560@gmail.com
    </div>
    ${d.title ? `<div style="font-size:13px;font-weight:600;margin-top:4px;letter-spacing:.3px;">${escHtml(d.title)}</div>` : ''}
  </div>`;

  /* ── Meta Row ── */
  html += `
  <div class="paper-meta-row">
    <span>Class: ${escHtml(d.cls)}</span>
    <span>Subject: ${escHtml(d.sub)}</span>
    ${d.dateStr ? `<span>Date: ${escHtml(d.dateStr)}</span>` : ''}
    ${d.timeAllwd ? `<span>Time: ${escHtml(d.timeAllwd)}</span>` : ''}
    <span>Total Marks: ${escHtml(String(totalMarks))}</span>
  </div>`;

  /* ── Instructions ── */
  if (d.instruct) {
    html += `<div class="paper-instructions">📌 Instructions: ${escHtml(d.instruct)}</div>`;
  }

  /* ══════════ SECTION I — MCQs ══════════ */
  html += `
  <div class="paper-section-title">
    Section I — Objective (MCQs) &nbsp; [Marks: ${escHtml(d.mcqM)}]
  </div>`;

  if (d.mcqs.length === 0) {
    html += `<p style="font-size:11px;color:#aaa;margin:6px 0;">No MCQs added.</p>`;
  } else {
    html += `<table class="mcq-table">`;
    d.mcqs.forEach(m => {
      const opts = ['A','B','C','D'].map(l => {
        const text = m.opts[l] ? escHtml(m.opts[l]) : `Option ${l}`;
        const isCorrect = m.correct === l;
        return `<span class="opt-row"><span class="opt-circle" style="${isCorrect ? 'background:#111;color:#fff;border-color:#111;' : ''}">${l}</span>${text}</span>`;
      }).join('');

      html += `
      <tr>
        <td class="mcq-qnum">${m.num}.</td>
        <td class="mcq-qtext">${escHtml(m.q)}</td>
        <td class="mcq-opts">${opts}</td>
      </tr>`;
    });
    html += `</table>`;
  }

  /* ══════════ SECTION II — Short Qs ══════════ */
  html += `
  <div class="paper-section-title">
    Section II — Short Questions &nbsp; [Marks: ${escHtml(d.shortM)}]
  </div>
  <div style="font-size:10.5px;color:#555;margin-bottom:6px;">Attempt all short questions.</div>`;

  if (d.shorts.length === 0) {
    html += `<p style="font-size:11px;color:#aaa;margin:6px 0;">No short questions added.</p>`;
  } else {
    html += `<ul class="paper-q-list">`;
    d.shorts.forEach(s => {
      html += `
      <li class="paper-q-item">
        <span class="pq-num">Q.${s.num}</span>
        <span>${escHtml(s.q)}</span>
      </li>`;
    });
    html += `</ul>`;
  }

  /* ══════════ SECTION III — Long Qs ══════════ */
  html += `
  <div class="paper-section-title">
    Section III — Long Questions &nbsp; [Marks: ${escHtml(d.longM)}]
  </div>
  <div style="font-size:10.5px;color:#555;margin-bottom:6px;">Attempt any required number of long questions. Each question carries equal marks.</div>`;

  if (d.longs.length === 0) {
    html += `<p style="font-size:11px;color:#aaa;margin:6px 0;">No long questions added.</p>`;
  } else {
    html += `<ul class="paper-q-list">`;
    d.longs.forEach(l => {
      html += `
      <li class="paper-q-item" style="padding:7px 0;">
        <span class="pq-num">Q.${l.num}</span>
        <span>${escHtml(l.q)}</span>
      </li>`;
    });
    html += `</ul>`;
  }

  /* ── Paper Footer ── */
  html += `
  <div class="paper-footer-line">
    <span>ThinkSphere Academy Daiwal &nbsp;|&nbsp; Amjad Hussain (Principal)</span>
    <span>0300-6008949 &nbsp;|&nbsp; moiz3560@gmail.com</span>
    <span>*** Good Luck ***</span>
  </div>`;

  return html;
}

/* ═══════════════════════════════════════
   DOWNLOAD PAPER (Print Dialog)
═══════════════════════════════════════ */
function downloadPaper() {
  generatePreview(); // ensure latest

  // Open in new window for clean print
  const a4Content = document.getElementById('a4Page').innerHTML;
  const printWin = window.open('', '_blank', 'width=900,height=700');

  if (!printWin) {
    alert('Please allow pop-ups for this site to download the paper.');
    return;
  }

  printWin.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>ThinkSphere Academy — Question Paper</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet"/>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      background: #fff;
      padding: 20mm 15mm;
      font-size: 12pt;
      line-height: 1.55;
      color: #111;
    }
    .paper-header { text-align:center; border-bottom:3px double #111; padding-bottom:10px; margin-bottom:10px; }
    .paper-academy-name { font-family:'Playfair Display',serif; font-size:18pt; font-weight:800; text-transform:uppercase; letter-spacing:1px; }
    .paper-academy-sub { font-size:9pt; color:#444; margin-top:3px; }
    .paper-meta-row { display:flex; justify-content:space-between; font-size:9pt; background:#f5f5f5; padding:5px 8px; margin:8px 0; border:1px solid #ccc; }
    .paper-meta-row span { font-weight:600; }
    .paper-section-title { text-align:center; font-size:10pt; font-weight:700; text-transform:uppercase; letter-spacing:1px; border:1.5px solid #111; padding:4px 10px; margin:14px 0 8px; background:#f9f9f9; }
    .paper-instructions { font-size:9pt; color:#333; padding:5px 8px; background:#fffde7; border-left:3px solid #fbc02d; margin:6px 0 10px; }
    .mcq-table { width:100%; border-collapse:collapse; font-size:10pt; margin-bottom:6px; }
    .mcq-table td { padding:3px 5px; vertical-align:top; }
    .mcq-table tr:nth-child(even) td { background:#fafafa; }
    .mcq-qnum { font-weight:700; width:24px; }
    .mcq-qtext { width:35%; }
    .mcq-opts { width:55%; }
    .opt-row { display:inline-block; margin-right:8px; font-size:9.5pt; }
    .opt-circle { display:inline-block; width:14px; height:14px; border:1.5px solid #555; border-radius:50%; text-align:center; line-height:11px; font-size:8pt; font-weight:700; margin-right:2px; }
    .paper-q-list { margin:0 0 6px; padding:0; list-style:none; }
    .paper-q-item { display:flex; gap:8px; padding:4px 0; border-bottom:1px dotted #ccc; font-size:10pt; align-items:flex-start; }
    .paper-q-item:last-child { border-bottom:none; }
    .pq-num { font-weight:700; min-width:22px; }
    .paper-footer-line { margin-top:20px; border-top:1.5px solid #333; padding-top:6px; font-size:9pt; color:#555; display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; }
    @page { size:A4; margin:0; }
  </style>
</head>
<body>
  ${a4Content}
</body>
</html>`);

  printWin.document.close();
  printWin.focus();
  setTimeout(() => printWin.print(), 800);
}

/* ═══════════════════════════════════════
   RESET
═══════════════════════════════════════ */
function resetAll() {
  if (!confirm('Are you sure you want to reset all questions? This cannot be undone.')) return;

  // Clear lists
  ['mcqList','shortList','longList'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });

  state.mcqs = [];
  state.shorts = [];
  state.longs = [];

  // Clear form fields
  ['paperTitle','paperTime','paperMarks','paperInstructions'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  document.getElementById('mcqMarks').value  = '15';
  document.getElementById('shortMarks').value = '24';
  document.getElementById('longMarks').value  = '36';

  // Reset A4
  const a4 = document.getElementById('a4Page');
  if (a4) {
    a4.innerHTML = `
    <div class="paper-placeholder">
      <div class="placeholder-icon">📄</div>
      <p>Fill in the form and click <strong>Preview Paper</strong> to see your exam paper here.</p>
    </div>`;
  }

  // Add one of each
  setTimeout(() => {
    addMCQ();
    addShortQ();
    addLongQ();
  }, 100);
}

/* ═══════════════════════════════════════
   HELPERS
═══════════════════════════════════════ */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
