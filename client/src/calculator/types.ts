export type Unit = 'm' | 'ft' | 'in' | 'ft+in';

export type Orientation = 'auto' | 'alongWidth' | 'alongLength';

export interface Room {
  id: string;
  name?: string;
  /**
   * Width stored in meters
   */
  width: number;
  /**
   * Length stored in meters
   */
  length: number;
  preferredOrientation?: Orientation;
}

export interface RollConfig {
  /**
   * Max usable length of a single roll in meters (e.g. 35m)
   */
  maxLengthMeters: number;
  /**
   * Available roll widths in meters (e.g. [4, 2, 1, 3.6576] where 12ft ~= 3.6576m)
   */
  availableWidthsMeters: number[];
}

export interface PatternRepeat {
  repeatX: number; // meters
  repeatY: number; // meters
  enabled: boolean;
}

export type SolverMode = 'heuristic' | 'exact';

export interface JobConfig {
  unit: Unit;
  rollConfig: RollConfig;
  patternRepeat: PatternRepeat;
  solverMode: SolverMode;
}

/**
 * A single strip of carpet to be cut from a roll.
 */
export interface StripRequirement {
  id: string;
  roomId: string;
  roomName?: string;
  /**
   * Length of the strip in meters (along the direction of the roll).
   */
  length: number;
  /**
   * Width of the strip in meters (perpendicular to the roll direction).
   */
  width: number;
  /**
   * Index of this strip within the room for layout purposes.
   */
  stripIndex: number;
  /**
   * Orientation actually used for this room when generating this strip.
   */
  orientationUsed: Exclude<Orientation, 'auto'>;
}

/**
 * A single roll instance (bin) and the strips assigned to it.
 */
export interface RollUsage {
  rollId: string;
  width: number;
  strips: Array<{
    stripId: string;
    length: number;
  }>;
  /**
   * Total length used in meters.
   */
  usedLength: number;
  /**
   * Remaining length (waste) in meters.
   */
  remainingLength: number;
}

export interface JobResult {
  strips: StripRequirement[];
  rolls: RollUsage[];
  /**
   * Sum of all room footprint areas (width * length).
   */
  totalRoomsArea: number;
  /**
   * Sum of all strip areas (length * width) – this includes any
   * over-cut due to pattern repeat or segmentation.
   */
  totalStripArea: number;
  /**
   * Estimated waste area = totalStripArea - totalRoomsArea (never negative).
   */
  totalWaste: number;
}


