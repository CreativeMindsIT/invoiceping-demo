import { buildReminders, daysOverdue } from './reminders.js';

/** Fixed demo date so the talk stays deterministic. */
const TODAY = '2026-12-06';

const statusEl = document.getElementById('status');
const tbody = document.querySelector('#invoices-table tbody');
const previewBtn = document.getElementById('preview-btn');
const reminderPanel = document.getElementById('reminder-panel');
const reminderList = document.getElementById('reminder-list');
const reminderCount = document.getElementById('reminder-count');

function formatEGP(amount) {
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(amount);
}

function renderTable(invoices) {
  tbody.replaceChildren();
  for (const inv of invoices) {
    const overdue = daysOverdue(inv, TODAY);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${inv.id}</td>
      <td>${inv.customer}</td>
      <td class="num">${formatEGP(inv.amount)}</td>
      <td>${inv.dueDate}</td>
      <td><span class="badge badge-${inv.status}">${inv.status}</span></td>
      <td class="num">${overdue > 0 ? overdue : '—'}</td>
      <td class="num">${inv.reminders_sent}</td>
    `;
    tbody.appendChild(tr);
  }
}

function showReminders(reminders) {
  reminderList.replaceChildren();
  for (const r of reminders) {
    const li = document.createElement('li');
    li.textContent = `${r.id} · ${r.customer} · ${formatEGP(r.amount)}`;
    reminderList.appendChild(li);
  }
  reminderCount.textContent = String(reminders.length);
  reminderPanel.hidden = false;
}

async function main() {
  statusEl.textContent = 'Loading invoices…';
  try {
    const res = await fetch('./data/invoices.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const invoices = await res.json();
    renderTable(invoices);
    statusEl.textContent = `Showing ${invoices.length} invoices · today = ${TODAY} (fixed for demo)`;

    previewBtn.addEventListener('click', () => {
      const reminders = buildReminders(invoices, TODAY);
      showReminders(reminders);
    });
    previewBtn.disabled = false;
  } catch (err) {
    statusEl.textContent = `Could not load data/invoices.json (${err.message}). Serve the repo root over HTTP.`;
  }
}

main();
