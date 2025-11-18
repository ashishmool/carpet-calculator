import { fromMeters, fromMetersCompound, toMeters } from '../calculator/units';
import type { Unit } from '../calculator/types';

describe('unit conversion', () => {
  const units: Unit[] = ['m', 'ft', 'in', 'ft+in'];

  it('round-trips meters for simple units', () => {
    const valueM = 10;
    for (const u of units) {
      if (u === 'ft+in') continue;
      const scalar = fromMeters(valueM, u);
      const back = toMeters(scalar, u);
      expect(back).toBeCloseTo(valueM, 5);
    }
  });

  it('converts compound feet+inches correctly', () => {
    const meters = toMeters({ feet: 10, inches: 6 }, 'ft+in');
    const compound = fromMetersCompound(meters);
    expect(compound.feet).toBeCloseTo(10, 3);
    expect(compound.inches).toBeCloseTo(6, 1);
  });
});


