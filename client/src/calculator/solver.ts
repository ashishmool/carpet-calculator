import type {
  JobResult,
  RollConfig,
  RollUsage,
  SolverMode,
  StripRequirement,
  Room,
} from './types';

/**
 * First-Fit Decreasing heuristic for 1D cutting stock.
 * We treat each roll as a bin with capacity = maxLengthMeters.
 */
function heuristicPackStrips(
  strips: StripRequirement[],
  rollConfig: RollConfig,
): RollUsage[] {
  const sorted = [...strips].sort((a, b) => b.length - a.length);
  const rolls: RollUsage[] = [];

  for (const strip of sorted) {
    let placed = false;
    for (const roll of rolls) {
      if (roll.width !== strip.width) continue;
      if (roll.usedLength + strip.length <= rollConfig.maxLengthMeters) {
        roll.strips.push({ stripId: strip.id, length: strip.length });
        roll.usedLength += strip.length;
        roll.remainingLength = rollConfig.maxLengthMeters - roll.usedLength;
        placed = true;
        break;
      }
    }

    if (!placed) {
      const rollId = `roll-${rolls.length + 1}`;
      const newRoll: RollUsage = {
        rollId,
        width: strip.width,
        strips: [{ stripId: strip.id, length: strip.length }],
        usedLength: strip.length,
        remainingLength: rollConfig.maxLengthMeters - strip.length,
      };
      rolls.push(newRoll);
    }
  }

  return rolls;
}

/**
 * A simple exact solver using backtracking for small instances.
 * This tries to minimize the number of rolls used by exploring assignments.
 * To avoid exponential blowup we cap the number of strips considered.
 */
function exactPackStrips(
  strips: StripRequirement[],
  rollConfig: RollConfig,
): RollUsage[] {
  const MAX_STRIPS_FOR_EXACT = 30;
  if (strips.length > MAX_STRIPS_FOR_EXACT) {
    return heuristicPackStrips(strips, rollConfig);
  }

  const sorted = [...strips].sort((a, b) => b.length - a.length);
  const best: { rolls: RollUsage[] | null } = { rolls: null };

  function backtrack(
    index: number,
    rolls: { width: number; used: number; entries: { stripId: string; length: number }[] }[],
  ) {
    if (index === sorted.length) {
      const candidate: RollUsage[] = rolls.map((r, idx) => ({
        rollId: `roll-${idx + 1}`,
        width: r.width,
        strips: [...r.entries],
        usedLength: r.used,
        remainingLength: rollConfig.maxLengthMeters - r.used,
      }));

      if (!best.rolls || candidate.length < best.rolls.length) {
        best.rolls = candidate;
      }
      return;
    }

    const strip = sorted[index];

    // Try putting strip into existing rolls
    for (let i = 0; i < rolls.length; i += 1) {
      const roll = rolls[i];
      if (roll.width !== strip.width) continue;
      if (roll.used + strip.length > rollConfig.maxLengthMeters) continue;

      roll.used += strip.length;
      roll.entries.push({ stripId: strip.id, length: strip.length });
      backtrack(index + 1, rolls);
      roll.entries.pop();
      roll.used -= strip.length;
    }

    // Try opening a new roll
    rolls.push({
      width: strip.width,
      used: strip.length,
      entries: [{ stripId: strip.id, length: strip.length }],
    });
    // Basic pruning: if we already have as many or more rolls than best found, stop.
    if (!best.rolls || rolls.length < best.rolls.length) {
      backtrack(index + 1, rolls);
    }
    rolls.pop();
  }

  backtrack(0, []);
  return best.rolls ?? heuristicPackStrips(strips, rollConfig);
}

export function solveJob(
  strips: StripRequirement[],
  rollConfig: RollConfig,
  solverMode: SolverMode,
  rooms: Room[],
): JobResult {
  const rolls =
    solverMode === 'exact'
      ? exactPackStrips(strips, rollConfig)
      : heuristicPackStrips(strips, rollConfig);

  const totalStripArea = strips.reduce(
    (sum, s) => sum + s.length * s.width,
    0,
  );

  const totalRoomsArea = rooms.reduce(
    (sum, room) => sum + room.width * room.length,
    0,
  );
  // Waste comes only from over-cut strips (pattern repeat, segmentation),
  // not from unused capacity up to the max roll length.
  const totalWaste = Math.max(0, totalStripArea - totalRoomsArea);

  return {
    strips,
    rolls,
    totalRoomsArea,
    totalStripArea,
    totalWaste,
  };
}


