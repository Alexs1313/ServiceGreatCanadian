import {generatePassCode} from '../src/utils/generatePassCode';

describe('generatePassCode', () => {
  it('returns GCC- prefix with 4 digits', () => {
    const code = generatePassCode();
    expect(code).toMatch(/^GCC-\d{4}$/);
  });

  it('generates different codes', () => {
    const codes = new Set(
      Array.from({length: 20}, () => generatePassCode()),
    );
    expect(codes.size).toBeGreaterThan(1);
  });
});
