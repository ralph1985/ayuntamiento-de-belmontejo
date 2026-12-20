import { describe, expect, it } from 'vitest';
import { isHolidaySeason } from '@js/holiday-season';

describe('holiday postcard season in Europe/Madrid', () => {
  it.each([
    ['2026-12-05T22:59:59Z', false],
    ['2026-12-05T23:00:00Z', true],
    ['2026-12-25T12:00:00Z', true],
    ['2027-01-07T22:59:59Z', true],
    ['2027-01-07T23:00:00Z', false],
    ['2027-07-01T10:00:00Z', false],
    ['2028-12-05T22:59:59Z', false],
    ['2028-12-05T23:00:00Z', true],
    ['2029-01-07T23:00:00Z', false],
  ])('handles %s (visible: %s)', (instant, expected) => {
    expect(isHolidaySeason(new Date(instant))).toBe(expected);
  });
});
