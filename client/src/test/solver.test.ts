import { generateStripsForRoom } from '../calculator/stripGeneration';
import { solveJob } from '../calculator/solver';
import type { PatternRepeat, RollConfig, Room } from '../calculator/types';

const baseRoom: Room = {
  id: 'r1',
  name: 'Test Room',
  width: 7,
  length: 18,
};

const noRepeat: PatternRepeat = {
  enabled: false,
  repeatX: 0,
  repeatY: 0,
};

const rollConfig: RollConfig = {
  maxLengthMeters: 35,
  availableWidthsMeters: [4],
};

describe('strip generation and solver', () => {
  it('generates expected strips for simple room', () => {
    const strips = generateStripsForRoom(baseRoom, 4, 'alongLength', noRepeat);
    expect(strips.length).toBe(2); // 7m width covered by 4m + 4m strips
    expect(strips[0].length).toBeCloseTo(18);
  });

  it('packs strips into rolls using heuristic', () => {
    const strips = generateStripsForRoom(baseRoom, 4, 'alongLength', noRepeat);
    const result = solveJob(strips, rollConfig, 'heuristic', [baseRoom]);
    expect(result.rolls.length).toBeGreaterThan(0);
    const totalUsed = result.rolls.reduce(
      (sum, r) => sum + r.usedLength,
      0,
    );
    expect(totalUsed).toBeCloseTo(36); // 2 * 18m
    // No pattern over-cuts here, so strip area should match room area and waste be zero.
    expect(result.totalWaste).toBeCloseTo(0);
  });

  it('handles pattern repeat rounding', () => {
    const repeat: PatternRepeat = {
      enabled: true,
      repeatX: 4,
      repeatY: 4,
    };
    const strips = generateStripsForRoom(baseRoom, 4, 'alongLength', repeat);
    // length 18 rounded up to 20
    expect(strips[0].length).toBeCloseTo(20);
  });
});


