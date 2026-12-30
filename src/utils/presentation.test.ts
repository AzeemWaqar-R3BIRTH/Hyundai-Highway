import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSectionIndex,
  nextSectionIndex,
  prevSectionIndex,
  getSectionProgress,
  formatSlideNumber,
  resolveKeyNavigation,
  shouldAutoStartFromSearch,
  computeGrowthCurve,
  validateInquiryForm,
  isValidationClean,
  buildWhatsAppPrefillUrl,
} from './presentation';

test('section index clamping and stepping stay within bounds', () => {
  assert.equal(clampSectionIndex(-3, 19), 0);
  assert.equal(clampSectionIndex(25, 19), 18);
  assert.equal(clampSectionIndex(4, 19), 4);
  assert.equal(nextSectionIndex(0, 19), 1);
  assert.equal(nextSectionIndex(18, 19), 18);
  assert.equal(prevSectionIndex(0, 19), 0);
  assert.equal(prevSectionIndex(5, 19), 4);
});

test('progress and slide number formatting match expected presentation values', () => {
  assert.equal(getSectionProgress(0, 19), 5);
  assert.equal(getSectionProgress(18, 19), 100);
  assert.equal(getSectionProgress(9, 19), 53);
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(8), '09');
  assert.equal(formatSlideNumber(18), '19');
});

test('keyboard navigation ignores arrow keys inside form fields and honors Escape', () => {
  assert.equal(resolveKeyNavigation('ArrowRight', 'div', false), 'next');
  assert.equal(resolveKeyNavigation('ArrowLeft', 'body', false), 'prev');
  assert.equal(resolveKeyNavigation('Home', 'body', false), 'first');
  assert.equal(resolveKeyNavigation('End', 'body', false), 'last');
  assert.equal(resolveKeyNavigation('ArrowRight', 'input', false), null);
  assert.equal(resolveKeyNavigation('ArrowRight', 'textarea', false), null);
  assert.equal(resolveKeyNavigation('ArrowRight', 'body', true), null);
  assert.equal(resolveKeyNavigation('Escape', 'input', true), 'escape');
});

test('autostart query param parsing detects ?autostart=1', () => {
  assert.equal(shouldAutoStartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutoStartFromSearch('?foo=bar&autostart=true'), true);
  assert.equal(shouldAutoStartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutoStartFromSearch(''), false);
});

test('computeGrowthCurve produces monotonic milestone trajectory ending at target', () => {
  const curve = computeGrowthCurve(2000, 15000, 20000);
  assert.equal(curve.length, 7);
  assert.equal(curve[0].target, 2000);
  assert.equal(curve[6].conservative, 15000);
  assert.equal(curve[6].target, 20000);
  for (let i = 1; i < curve.length; i += 1) {
    assert.ok(curve[i].target >= curve[i - 1].target);
    assert.ok(curve[i].conservative >= curve[i - 1].conservative);
  }
});

test('validateInquiryForm rejects invalid fields and accepts valid submissions', () => {
  const invalid = validateInquiryForm({
    fullName: 'A',
    roleTitle: '',
    email: 'not-an-email',
    phone: '123',
    focusArea: 'Full Retainer',
    notes: '',
  });
  assert.equal(isValidationClean(invalid), false);
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);

  const valid = validateInquiryForm({
    fullName: 'Tariq Siddiqui',
    roleTitle: 'General Manager',
    email: 'tariq@hyundaihighway.com',
    phone: '+92 304 111 4468',
    focusArea: 'Full 3S Growth Strategy',
    notes: 'Schedule boardroom walkthrough',
  });
  assert.equal(isValidationClean(valid), true);

  const waUrl = buildWhatsAppPrefillUrl('+923102908090', {
    fullName: 'Tariq Siddiqui',
    roleTitle: 'GM',
    email: 'tariq@hyundaihighway.com',
    phone: '+923041114468',
    focusArea: 'Full 3S Growth Strategy',
    notes: '',
  });
  assert.ok(waUrl.startsWith('https://wa.me/923102908090?text='));
  assert.ok(waUrl.includes('Tariq%20Siddiqui'));
});
