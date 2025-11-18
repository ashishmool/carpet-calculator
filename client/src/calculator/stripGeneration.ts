import type {
  Orientation,
  PatternRepeat,
  Room,
  RollConfig,
  StripRequirement,
} from './types';

let stripIdCounter = 0;

function nextStripId() {
  stripIdCounter += 1;
  return `strip-${stripIdCounter}`;
}

function applyPatternRepeat(length: number, repeat: PatternRepeat): number {
  if (!repeat.enabled) return length;
  const step = repeat.repeatY || repeat.repeatX;
  if (!step || step <= 0) return length;
  const multiples = Math.ceil(length / step);
  return multiples * step;
}

export interface RoomOrientationCandidate {
  orientation: Exclude<Orientation, 'auto'>;
  strips: StripRequirement[];
}

/**
 * Generate strip requirements for a single room under a fixed orientation
 * and chosen roll width.
 *
 * If orientation is 'alongLength', strips run the length of the room and
 * are stacked across the width. If 'alongWidth', the opposite.
 */
export function generateStripsForRoom(
  room: Room,
  rollWidth: number,
  orientation: Exclude<Orientation, 'auto'>,
  patternRepeat: PatternRepeat,
): StripRequirement[] {
  const alongLength = orientation === 'alongLength';
  const runLength = alongLength ? room.length : room.width;
  const runWidthTotal = alongLength ? room.width : room.length;

  const stripLength = applyPatternRepeat(runLength, patternRepeat);
  const stripsNeeded = Math.ceil(runWidthTotal / rollWidth);

  const strips: StripRequirement[] = [];

  for (let i = 0; i < stripsNeeded; i += 1) {
    strips.push({
      id: nextStripId(),
      roomId: room.id,
      roomName: room.name,
      length: stripLength,
      width: rollWidth,
      stripIndex: i,
      orientationUsed: orientation,
    });
  }

  return strips;
}

/**
 * Generate the better of two orientations for a room, given a specific
 * roll width. We approximate "better" by smaller total strip area, which
 * correlates with less waste when packed into rolls.
 */
export function chooseBestOrientationForRoom(
  room: Room,
  rollWidth: number,
  patternRepeat: PatternRepeat,
): RoomOrientationCandidate {
  const alongLengthStrips = generateStripsForRoom(
    room,
    rollWidth,
    'alongLength',
    patternRepeat,
  );
  const alongWidthStrips = generateStripsForRoom(
    room,
    rollWidth,
    'alongWidth',
    patternRepeat,
  );

  const area = (strips: StripRequirement[]) =>
    strips.reduce((sum, s) => sum + s.length * s.width, 0);
  const jointCount = (strips: StripRequirement[]) => strips.length;

  const pref = room.preferredOrientation;
  if (pref === 'alongLength') {
    return { orientation: 'alongLength', strips: alongLengthStrips };
  }
  if (pref === 'alongWidth') {
    return { orientation: 'alongWidth', strips: alongWidthStrips };
  }

  const areaLength = area(alongLengthStrips);
  const areaWidth = area(alongWidthStrips);
  const jointsLength = jointCount(alongLengthStrips);
  const jointsWidth = jointCount(alongWidthStrips);

  const epsilon = 1e-6;
  if (areaLength < areaWidth - epsilon) {
    return { orientation: 'alongLength', strips: alongLengthStrips };
  }
  if (areaWidth < areaLength - epsilon) {
    return { orientation: 'alongWidth', strips: alongWidthStrips };
  }

  // Areas are effectively equal; prefer the orientation with fewer joints (strips).
  if (jointsLength < jointsWidth) {
    return { orientation: 'alongLength', strips: alongLengthStrips };
  }
  if (jointsWidth < jointsLength) {
    return { orientation: 'alongWidth', strips: alongWidthStrips };
  }

  // Still tied – retain existing preference for alongLength.
  return { orientation: 'alongLength', strips: alongLengthStrips };
}

/**
 * Generate strip requirements for all rooms for a given roll config.
 * For each room, we also choose the most efficient orientation.
 */
export function generateStripsForJob(
  rooms: Room[],
  rollConfig: RollConfig,
  patternRepeat: PatternRepeat,
): StripRequirement[] {
  // For now, pick the widest roll width as the preferred one for coverage;
  // this can be made configurable per room later.
  const rollWidth = Math.max(...rollConfig.availableWidthsMeters);

  return rooms.flatMap((room) =>
    chooseBestOrientationForRoom(room, rollWidth, patternRepeat).strips,
  );
}


