import { describe, expect, it } from 'vitest';
import { useToggle } from './useToggle';

describe('useToggle', () => {
  it('toggles a boolean ref', () => {
    const [enabled, toggle] = useToggle();

    expect(enabled.value).toBe(false);
    expect(toggle()).toBe(true);
    expect(enabled.value).toBe(true);
    expect(toggle(false)).toBe(false);
  });
});
