/**
 * InvoicePing reminder helpers.
 * All invoice data is expected to be fictional demo data.
 */

/**
 * @param {{ dueDate: string }} invoice
 * @param {string} today ISO date YYYY-MM-DD
 * @returns {number} whole days past due (negative if not yet due)
 */
export function daysOverdue(invoice, today) {
  const due = Date.parse(`${invoice.dueDate}T00:00:00Z`);
  const now = Date.parse(`${today}T00:00:00Z`);
  return Math.floor((now - due) / 86_400_000);
}

/**
 * @param {{ dueDate: string, status: string }} invoice
 * @param {string} today ISO date YYYY-MM-DD
 * @returns {boolean}
 */
export function shouldSendReminder(invoice, today) {
  // BUG (intentional for the live demo): ignores status, so paid invoices
  // that are overdue still get reminders.
  return daysOverdue(invoice, today) > 0;
}

/**
 * @param {Array<{ id: string, customer: string, amount: number, dueDate: string, status: string }>} invoices
 * @param {string} today ISO date YYYY-MM-DD
 * @returns {Array<{ id: string, customer: string, amount: number }>}
 */
export function buildReminders(invoices, today) {
  return invoices
    .filter((invoice) => shouldSendReminder(invoice, today))
    .map(({ id, customer, amount }) => ({ id, customer, amount }));
}
