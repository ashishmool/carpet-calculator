import type { Unit } from './types';

// Constant conversions
const M_PER_FOOT = 0.3048;
const M_PER_INCH = 0.0254;

export interface CompoundFeetInches {
  feet: number;
  inches: number;
}

/**
 * Normalize any input value to meters.
 * - For 'ft+in', provide a CompoundFeetInches object.
 * - For other units, provide a numeric value.
 */
export function toMeters(
  value: number | CompoundFeetInches,
  unit: Unit,
): number {
  if (unit === 'm') return value as number;

  if (unit === 'ft') {
    return (value as number) * M_PER_FOOT;
  }

  if (unit === 'in') {
    return (value as number) * M_PER_INCH;
  }

  // ft+in compound
  const { feet, inches } = value as CompoundFeetInches;
  return feet * M_PER_FOOT + inches * M_PER_INCH;
}

/**
 * Convert meters to a scalar in the target unit.
 * For 'ft+in' you probably want `fromMetersCompound`.
 */
export function fromMeters(meters: number, unit: Unit): number {
  if (unit === 'm') return meters;
  if (unit === 'ft') return meters / M_PER_FOOT;
  if (unit === 'in') return meters / M_PER_INCH;
  // ft+in: return in feet as a scalar, caller can split if desired
  return meters / M_PER_FOOT;
}

/**
 * Convert meters into a feet+inches representation with inch precision.
 */
export function fromMetersCompound(meters: number): CompoundFeetInches {
  const totalInches = meters / M_PER_INCH;
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches - feet * 12;
  // Round to 1/16 inch precision to avoid floating noise
  const roundedInches = Math.round(inches * 16) / 16;
  return { feet, inches: roundedInches };
}

/**
 * Utility for formatting a length nicely according to unit.
 */
export function formatLength(meters: number, unit: Unit): string {
  if (!Number.isFinite(meters)) return '—';

  if (unit === 'ft+in') {
    const { feet, inches } = fromMetersCompound(meters);
    const inchesStr = inches.toFixed(inches % 1 === 0 ? 0 : 2);
    return `${feet} ft ${inchesStr} in`;
  }

  const scalar = fromMeters(meters, unit);
  const decimals = unit === 'm' ? 2 : 1;
  return `${scalar.toFixed(decimals)} ${unit}`;
}


