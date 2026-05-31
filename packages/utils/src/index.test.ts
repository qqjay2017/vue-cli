import { describe, expect, it } from 'vitest';
import { clamp, isString, toArray } from './index';

describe('@vue3-library/utils', () => {
  it('normalizes nullable and scalar values into arrays', () => {
    expect(toArray(null)).toEqual([]);
    expect(toArray('value')).toEqual(['value']);
    expect(toArray(['a', 'b'])).toEqual(['a', 'b']);
  });

  it('checks string values', () => {
    expect(isString('value')).toBe(true);
    expect(isString(1)).toBe(false);
  });

  it('clamps values between min and max', () => {
    expect(clamp(5, 1, 3)).toBe(3);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(4, 0, 10)).toBe(4);
  });
});
