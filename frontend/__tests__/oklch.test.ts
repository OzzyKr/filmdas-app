import { oklchToHex } from '@/utils/oklch';

describe('oklchToHex', () => {
  it('produces a 6-digit lowercase hex string', () => {
    expect(oklchToHex(0.55, 0.16, 14)).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('maps full lightness to white', () => {
    expect(oklchToHex(1, 0, 0)).toBe('#ffffff');
  });

  it('maps zero lightness to black', () => {
    expect(oklchToHex(0, 0, 0)).toBe('#000000');
  });

  it('is deterministic for the same inputs', () => {
    expect(oklchToHex(0.32, 0.13, 200)).toBe(oklchToHex(0.32, 0.13, 200));
  });

  it('brightens as lightness increases', () => {
    const dark = oklchToHex(0.2, 0.05, 20);
    const light = oklchToHex(0.8, 0.05, 20);
    expect(parseInt(light.slice(1), 16)).toBeGreaterThan(
      parseInt(dark.slice(1), 16),
    );
  });
});
