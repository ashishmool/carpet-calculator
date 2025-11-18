import { useCallback, useEffect, useMemo, useState, memo } from 'react';
import { generateStripsForJob } from '../calculator/stripGeneration';
import { solveJob } from '../calculator/solver';
import type {
  JobConfig,
  JobResult,
  PatternRepeat,
  Room,
  RollConfig,
  SolverMode,
  Unit,
} from '../calculator/types';
import { formatLength } from '../calculator/units';
import { pdf, Page, Text, View, Document } from '@react-pdf/renderer';

type Props = {
  showToast?: (msg: string, type?: 'success' | 'error' | 'info') => void;
};

type PersistedState = {
  config: JobConfig;
  rooms: Room[];
  result: JobResult | null;
};

const STORAGE_KEY = 'carpet-calculator-state';

function readPersistedState(): PersistedState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PersistedState) : null;
  } catch {
    return null;
  }
}

const DEFAULT_ROLL_CONFIG: RollConfig = {
  maxLengthMeters: 35,
  availableWidthsMeters: [4],
};

const DEFAULT_PATTERN_REPEAT: PatternRepeat = {
  enabled: false,
  repeatX: 4,
  repeatY: 4,
};

const SAMPLE_ROOMS: Room[] = [
  { id: 'r1', name: 'Hall', width: 23, length: 52 },
  { id: 'r2', name: 'Room A', width: 18.5, length: 30 },
  { id: 'r3', name: 'Room B', width: 14, length: 19 },
  { id: 'r4', name: 'Small', width: 11, length: 24 },
];

const units: Unit[] = ['m', 'ft', 'in', 'ft+in'];

function createInitialConfig(): JobConfig {
  return {
    unit: 'm',
    rollConfig: { ...DEFAULT_ROLL_CONFIG },
    patternRepeat: { ...DEFAULT_PATTERN_REPEAT },
    solverMode: 'heuristic',
  };
}

const SummaryPdf = memo(function SummaryPdf({ jobConfig, result }: { jobConfig: JobConfig; result: JobResult }) {
  return (
    <Document>
      <Page size="A4" style={{ padding: 24 }}>
        <Text style={{ fontSize: 20, marginBottom: 12 }}>Carpet Requirement Summary</Text>
        <Text>Unit: {jobConfig.unit}</Text>
        <Text>Roll max length: {jobConfig.rollConfig.maxLengthMeters.toFixed(2)} m</Text>
        <Text>Roll widths: {jobConfig.rollConfig.availableWidthsMeters.map((w) => w.toFixed(2)).join(', ')} m</Text>
        <Text style={{ marginTop: 8 }}>
          Total room area: {result.totalRoomsArea.toFixed(2)} m²
        </Text>
        <Text>
          Total strip area: {result.totalStripArea.toFixed(2)} m², Estimated waste: {result.totalWaste.toFixed(2)} m²
        </Text>
        <Text style={{ marginTop: 12, fontSize: 16 }}>Roll usage</Text>
        {result.rolls.map((roll) => (
          <View key={roll.rollId} style={{ marginTop: 4 }}>
            <Text>
              {roll.rollId}: width {roll.width.toFixed(2)} m, used {roll.usedLength.toFixed(2)} m, waste{' '}
              {roll.remainingLength.toFixed(2)} m
            </Text>
          </View>
        ))}
      </Page>
      <Page size="A4" style={{ padding: 24 }}>
        <Text style={{ fontSize: 18, marginBottom: 12 }}>Strip list</Text>
        {result.strips.map((strip) => (
          <View key={strip.id} style={{ marginBottom: 2 }}>
            <Text>
              {strip.roomName ?? strip.roomId} – strip #{strip.stripIndex + 1} – length{' '}
              {strip.length.toFixed(2)} m, width {strip.width.toFixed(2)} m ({strip.orientationUsed})
            </Text>
          </View>
        ))}
      </Page>
    </Document>
  );
});

function parseRoomsJson(input: string): Room[] | null {
  try {
    const parsed = JSON.parse(input);
    if (!Array.isArray(parsed)) return null;
    return parsed as Room[];
  } catch {
    return null;
  }
}

export default function CarpetCalculatorPage({ showToast }: Props) {
  const persistedState = useMemo(() => readPersistedState(), []);
  const [config, setConfig] = useState<JobConfig>(() => persistedState?.config ?? createInitialConfig());
  const [rooms, setRooms] = useState<Room[]>(() => persistedState?.rooms ?? SAMPLE_ROOMS);
  const [result, setResult] = useState<JobResult | null>(() => persistedState?.result ?? null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [importText, setImportText] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stateToPersist: PersistedState = {
      config,
      rooms,
      result,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist));
  }, [config, rooms, result]);

  const handleCalculate = () => {
    if (!rooms.length) {
      showToast?.('Please add at least one room', 'error');
      return;
    }

    const strips = generateStripsForJob(rooms, config.rollConfig, config.patternRepeat);
    const solved = solveJob(strips, config.rollConfig, config.solverMode, rooms);
    setResult(solved);
    showToast?.('Calculation complete', 'success');
  };

  const handleAddRoom = () => {
    const idx = rooms.length + 1;
    setRooms([
      ...rooms,
      {
        id: `room-${idx}`,
        name: `Room ${idx}`,
        width: 5,
        length: 5,
        preferredOrientation: 'auto',
      },
    ]);
  };

  const handleRoomChange = (roomId: string, partial: Partial<Room>) => {
    setRooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, ...partial } : r)));
  };

  const handleImportJson = () => {
    const parsed = parseRoomsJson(importText);
    if (!parsed) {
      showToast?.('Invalid JSON – expected an array of rooms', 'error');
      return;
    }
    setRooms(parsed);
    showToast?.('Rooms imported from JSON', 'success');
  };

  const exportJson = useMemo(
    () => JSON.stringify({ config, rooms }, null, 2),
    [config, rooms],
  );

  const handleUnitChange = (unit: Unit) => {
    setConfig((prev) => ({ ...prev, unit }));
  };

  const handleSolverModeChange = (mode: SolverMode) => {
    setConfig((prev) => ({ ...prev, solverMode: mode }));
  };

  const updateRollConfig = (partial: Partial<RollConfig>) => {
    setConfig((prev) => ({ ...prev, rollConfig: { ...prev.rollConfig, ...partial } }));
  };

  const updatePattern = (partial: Partial<PatternRepeat>) => {
    setConfig((prev) => ({ ...prev, patternRepeat: { ...prev.patternRepeat, ...partial } }));
  };

  const handleDownloadPdf = useCallback(async () => {
    if (!result) return;
    setIsGeneratingPdf(true);
    try {
      const blob = await pdf(<SummaryPdf jobConfig={config} result={result} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'carpet-job.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      showToast?.('PDF ready for download', 'success');
    } catch (error) {
      console.error('PDF generation error:', error);
      showToast?.('Failed to generate PDF. Please try again.', 'error');
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [config, result, showToast]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-6 lg:py-10">
        <header className="mb-6 lg:mb-8">
          <h1 className="text-2xl lg:text-3xl font-semibold mb-2">
            Carpet Requirement Calculator & Layout Planner
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 max-w-2xl">
            Configure roll sizes, pattern repeats and rooms, then calculate optimal roll usage.
            You can export the full job as JSON or download a printable PDF summary.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Left column – configuration */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 lg:p-5 space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-3">Job configuration</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-medium">Unit</span>
                  <select
                    value={config.unit}
                    onChange={(e) => handleUnitChange(e.target.value as Unit)}
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  >
                    {units.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-medium">Solver mode</span>
                  <select
                    value={config.solverMode}
                    onChange={(e) => handleSolverModeChange(e.target.value as SolverMode)}
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  >
                    <option value="heuristic">Heuristic (fast)</option>
                    <option value="exact">Exact (slower)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-medium">Max roll length (m)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={config.rollConfig.maxLengthMeters}
                    onChange={(e) =>
                      updateRollConfig({ maxLengthMeters: Number(e.target.value) || 0 })
                    }
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1 col-span-2">
                  <span className="font-medium">Roll widths (m, comma separated)</span>
                  <input
                    type="text"
                    value={config.rollConfig.availableWidthsMeters.join(', ')}
                    onChange={(e) => {
                      const parts = e.target.value
                        .split(',')
                        .map((p) => Number(p.trim()))
                        .filter((n) => !Number.isNaN(n) && n > 0);
                      if (parts.length) {
                        updateRollConfig({ availableWidthsMeters: parts });
                      }
                    }}
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h2 className="text-lg font-semibold mb-3">Pattern repeat</h2>
              <div className="grid grid-cols-2 gap-3 text-sm items-end">
                <label className="flex items-center gap-2 col-span-2">
                  <input
                    type="checkbox"
                    checked={config.patternRepeat.enabled}
                    onChange={(e) => updatePattern({ enabled: e.target.checked })}
                    className="h-4 w-4"
                  />
                  <span>Enable pattern repeat alignment</span>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-medium">Repeat X (m)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={config.patternRepeat.repeatX}
                    onChange={(e) => updatePattern({ repeatX: Number(e.target.value) || 0 })}
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-medium">Repeat Y (m)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={config.patternRepeat.repeatY}
                    onChange={(e) => updatePattern({ repeatY: Number(e.target.value) || 0 })}
                    className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-sm"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Rooms</h2>
                <button
                  type="button"
                  onClick={handleAddRoom}
                  className="inline-flex items-center rounded-md bg-blue-600 text-white px-3 py-1.5 text-xs font-medium hover:bg-blue-700 btn-hover"
                >
                  + Add room
                </button>
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1 scrollbar-hide">
                {rooms.map((room) => (
                  <div
                    key={room.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-md p-2.5 flex flex-col gap-2 text-xs bg-slate-50/80 dark:bg-gray-900/60"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={room.name ?? ''}
                        onChange={(e) => handleRoomChange(room.id, { name: e.target.value })}
                        placeholder="Room name"
                        className="flex-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1"
                      />
                      <button
                        type="button"
                        onClick={() => setRooms((prev) => prev.filter((r) => r.id !== room.id))}
                        className="text-red-500 hover:text-red-600 px-1"
                        aria-label={`Remove ${room.name ?? room.id}`}
                      >
                        ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <label className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-medium">
                          Width (m)
                        </span>
                        <input
                          type="number"
                          step="0.1"
                          value={room.width}
                          onChange={(e) =>
                            handleRoomChange(room.id, { width: Number(e.target.value) || 0 })
                          }
                          className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1"
                        />
                      </label>

                      <label className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-medium">
                          Length (m)
                        </span>
                        <input
                          type="number"
                          step="0.1"
                          value={room.length}
                          onChange={(e) =>
                            handleRoomChange(room.id, { length: Number(e.target.value) || 0 })
                          }
                          className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1"
                        />
                      </label>

                      <label className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-medium">
                          Orientation
                        </span>
                        <select
                          value={room.preferredOrientation ?? 'auto'}
                          onChange={(e) =>
                            handleRoomChange(room.id, {
                              preferredOrientation: e.target.value as Room['preferredOrientation'],
                            })
                          }
                          className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1"
                        >
                          <option value="auto">Auto</option>
                          <option value="alongWidth">Along width</option>
                          <option value="alongLength">Along length</option>
                        </select>
                      </label>
                    </div>
                  </div>
                ))}

                {!rooms.length && (
                  <p className="text-xs text-gray-500">
                    No rooms configured yet. Add a room or paste rooms JSON below.
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2 text-xs">
              <h2 className="text-sm font-semibold">Import / export (JSON)</h2>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder='Paste rooms JSON here (e.g. [{ "id": "r1", "width": 5, "length": 7 }] )'
                className="w-full h-24 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-2 py-1.5 text-xs font-mono"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleImportJson}
                  className="inline-flex items-center rounded-md bg-slate-700 text-white px-3 py-1.5 font-medium hover:bg-slate-800 btn-hover"
                >
                  Import rooms JSON
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      .writeText(exportJson)
                      .then(() => showToast?.('Job JSON copied to clipboard', 'success'))
                      .catch(() => showToast?.('Unable to copy JSON', 'error'));
                  }}
                  className="inline-flex items-center rounded-md border border-slate-400 text-slate-800 dark:text-slate-100 px-3 py-1.5 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 btn-hover"
                >
                  Copy job JSON
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleCalculate}
                className="w-full inline-flex justify-center items-center rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-700 btn-hover"
              >
                Calculate carpet usage
              </button>
            </div>
          </section>

          {/* Right column – results */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 lg:p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Results & layout</h2>
                <p className="text-xs text-gray-500 max-w-md">
                  Shows total area, roll usage and a high-level layout of strips per room. Use PDF
                  export for a printable report.
                </p>
              </div>
              {result && (
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center rounded-md border border-slate-400 text-slate-900 dark:text-slate-100 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 btn-hover disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGeneratingPdf ? 'Preparing PDF…' : 'Download PDF'}
                </button>
              )}
            </div>

            {result ? (
              <>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-slate-50 dark:bg-gray-900/60 rounded-lg p-3">
                    <p className="text-xs uppercase text-gray-500 mb-1">Totals</p>
                    <p className="font-semibold">
                      Total room area:{' '}
                      <span className="font-mono">
                        {result.totalRoomsArea.toFixed(2)} m²
                      </span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Total strip area:{' '}
                      <span className="font-mono">
                        {result.totalStripArea.toFixed(2)} m²
                      </span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Waste (from over-cuts):{' '}
                      <span className="font-mono">
                        {result.totalWaste.toFixed(2)} m²
                      </span>
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-gray-900/60 rounded-lg p-3">
                    <p className="text-xs uppercase text-gray-500 mb-1">Rolls</p>
                    <p className="font-semibold">
                      Rolls used:{' '}
                      <span className="font-mono">
                        {result.rolls.length}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Max roll length:{' '}
                      {formatLength(config.rollConfig.maxLengthMeters, 'm')}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <h3 className="text-sm font-semibold mb-2">Roll usage</h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1 scrollbar-hide text-xs">
                    {result.rolls.map((roll) => (
                      <div
                        key={roll.rollId}
                        className="flex justify-between items-center bg-slate-50 dark:bg-gray-900/60 rounded-md px-2 py-1.5"
                      >
                        <div>
                          <p className="font-medium">
                            {roll.rollId} – {roll.width.toFixed(2)} m width
                          </p>
                          <p className="text-[11px] text-gray-500">
                            Strips: {roll.strips.length} · used{' '}
                            {roll.usedLength.toFixed(2)} m · remaining capacity{' '}
                            {roll.remainingLength.toFixed(2)} m
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex-1 flex flex-col min-h-[220px]">
                  <h3 className="text-sm font-semibold mb-2">Room layouts (schematic)</h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-1">
                    Each block represents one carpet piece. Joints run between adjacent pieces, and labels
                    show exact length × width.
                  </p>
                  <div className="flex-1 overflow-y-auto pr-1 scrollbar-hide space-y-3">
                    {rooms.map((room) => {
                      const stripsForRoom = result.strips.filter((s) => s.roomId === room.id);
                      if (!stripsForRoom.length) return null;

                      // Horizontal axis represents strip LENGTH, vertical axis represents strip WIDTH.
                      // This way, when you have two 4m × 9m pieces for an 8m × 9m room, the joint
                      // appears along the 4m side (stacked vertically) to illustrate 8m × 9m.
                      const maxStripLength = Math.max(...stripsForRoom.map((s) => s.length));
                      const totalStripWidth =
                        stripsForRoom.reduce((sum, s) => sum + s.width, 0) || room.width || 1;

                      const lengthScale = maxStripLength > 0 ? 180 / maxStripLength : 1; // horizontal
                      const widthScale = 40 / totalStripWidth; // vertical

                      let currentY = 10; // start a bit from top

                      return (
                        <div
                          key={room.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-md p-2"
                        >
                          <p className="text-xs font-medium mb-1">
                            {room.name ?? room.id}{' '}
                            <span className="text-[11px] text-gray-500">
                              ({room.width.toFixed(1)}m × {room.length.toFixed(1)}m)
                            </span>
                          </p>
                          <svg
                            viewBox="0 0 200 60"
                            className="w-full h-20 border border-dashed border-slate-300 dark:border-slate-700 rounded-sm bg-slate-50 dark:bg-gray-900/60"
                          >
                            {stripsForRoom.map((strip, index) => {
                              const rectWidth = Math.max(20, strip.length * lengthScale); // length along X
                              const rectHeight = Math.max(8, strip.width * widthScale - 2); // width along Y
                              const x = 10;
                              const y = currentY;
                              currentY += rectHeight + 4;

                              return (
                                <g key={strip.id}>
                                  <rect
                                    x={x}
                                    y={y}
                                    width={rectWidth}
                                    height={rectHeight}
                                    rx={2}
                                    className="fill-blue-500/70 dark:fill-blue-400/80"
                                  />
                                  {/* Joint indicator: thin horizontal line between pieces (along the 4m side) */}
                                  {index > 0 && (
                                    <line
                                      x1={8}
                                      y1={y}
                                      x2={192}
                                      y2={y}
                                      stroke="#0f172a"
                                      strokeWidth={0.6}
                                      strokeDasharray="2 2"
                                      className="opacity-70"
                                    />
                                  )}
                                  <text
                                    x={x + rectWidth / 2}
                                    y={y + rectHeight / 2 - 2}
                                    textAnchor="middle"
                                    fontSize="6"
                                    fill="#0f172a"
                                  >
                                    {strip.length.toFixed(2)}m
                                  </text>
                                  <text
                                    x={x + rectWidth / 2}
                                    y={y + rectHeight / 2 + 6}
                                    textAnchor="middle"
                                    fontSize="6"
                                    fill="#0f172a"
                                  >
                                    × {strip.width.toFixed(2)}m
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-sm text-gray-500 max-w-md text-center">
                  Configure your rolls and rooms on the left, then click{' '}
                  <span className="font-semibold">Calculate carpet usage</span> to see roll
                  allocations, estimated waste and a schematic strip layout per room.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}


