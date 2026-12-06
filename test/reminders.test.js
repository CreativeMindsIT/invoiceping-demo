import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  daysOverdue,
  shouldSendReminder,
  buildReminders,
} from '../src/reminders.js';

const TODAY = '2026-12-06';

describe('reminders', () => {
  it('sends a reminder for an overdue open invoice', () => {
    const invoice = {
      id: 'INV-1001',
      customer: 'Amira Hassan',
      amount: 1850,
      dueDate: '2026-11-15',
      status: 'open',
    };

    assert.ok(daysOverdue(invoice, TODAY) > 0);
    assert.equal(shouldSendReminder(invoice, TODAY), true);
    assert.deepEqual(buildReminders([invoice], TODAY), [
      { id: 'INV-1001', customer: 'Amira Hassan', amount: 1850 },
    ]);
  });

  it('does not send a reminder for an invoice that is not yet due', () => {
    const invoice = {
      id: 'INV-1007',
      customer: 'Tarek Nabil',
      amount: 2100,
      dueDate: '2026-12-15',
      status: 'open',
    };

    assert.ok(daysOverdue(invoice, TODAY) <= 0);
    assert.equal(shouldSendReminder(invoice, TODAY), false);
    assert.deepEqual(buildReminders([invoice], TODAY), []);
  });

  it('does not send a reminder for a paid overdue invoice', () => {
    const paid = {
      id: 'INV-1003',
      customer: 'Lina Farouk',
      amount: 920,
      dueDate: '2026-11-01',
      status: 'paid',
    };
    const open = {
      id: 'INV-1001',
      customer: 'Amira Hassan',
      amount: 1850,
      dueDate: '2026-11-15',
      status: 'open',
    };

    assert.ok(daysOverdue(paid, TODAY) > 0);
    assert.equal(shouldSendReminder(paid, TODAY), false);
    assert.equal(shouldSendReminder(open, TODAY), true);
    assert.deepEqual(buildReminders([paid, open], TODAY), [
      { id: 'INV-1001', customer: 'Amira Hassan', amount: 1850 },
    ]);
  });
});
