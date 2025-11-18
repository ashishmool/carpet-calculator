## Carpet Requirement Calculator (React + Vite + TypeScript)

**One-liner**: Responsive React + Vite + TypeScript web application that calculates optimum carpet usage for multiple rooms with configurable roll lengths/widths, unit handling, pattern-repeat support, bin-packing optimisation, and printable PDF summaries.

### Running the app

- **Install dependencies**: `npm install`
- **Start dev server**: `npm run dev`
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`
- **Run tests (Jest + RTL)**: `npm test`

The carpet calculator is available at the route `/carpet-calculator` in the running app.

### Core concepts

- **Units**: All internal calculations are done in meters. User-facing inputs/outputs support meters, feet, inches and compound ft+in via helpers in `calculator/units.ts`.
- **Rooms**: Each room has width/length (stored in meters) and an optional orientation preference (`auto | alongWidth | alongLength`).
- **Roll configuration**: `maxLengthMeters` and `availableWidthsMeters` control maximum roll length and permissible widths.
- **Pattern repeat**: Optional pattern repeat (X/Y) can round strip lengths up to the nearest repeat multiple to keep seams aligned.

### Algorithm overview

- **Strip generation**: For each room, the app evaluates both orientations and generates strips using `generateStripsForRoom` / `generateStripsForJob`, applying pattern repeat rounding when enabled.
- **Bin packing / cutting stock**:
  - Default **First Fit Decreasing heuristic** for speed on large jobs.
  - Optional **exact backtracking solver** for smaller jobs (`solverMode = 'exact'`), minimising number of rolls.
- **Job result**: `solveJob` combines strip list and roll usage into total area and estimated waste.

### UI overview

- **`carpet-calculator` page**:
  - Configuration panel: units, roll lengths/widths, pattern repeat, solver mode.
  - Room editor: add/edit/remove rooms (name, width, length, orientation), seeded with sample rooms from the prompt.
  - Import/export: paste JSON to import rooms; copy full job JSON (config + rooms) to clipboard.
  - Results: summary cards, roll list, and simple SVG-based schematic strip layout per room.
  - PDF export: `Download PDF` button generates a multi-page PDF summary using `@react-pdf/renderer`.

### Tests

- **Unit conversion**: `src/test/units.test.ts` validates metre/ft/in/ft+in conversions and compound feet+inches behaviour.
- **Algorithm**: `src/test/solver.test.ts` covers strip generation, pattern repeat rounding, and bin-packing via `solveJob`.

### Extensibility notes

- The solver is deliberately modular (`calculator/solver.ts`) so you can plug in more advanced ILP or cutting-stock implementations.
- Layout logic is encapsulated in the calculator page; you can replace the schematic SVG viewer with more detailed room drafting as needed.
- For large jobs (hundreds of rooms) consider offloading heavy solver runs into a Web Worker to keep the UI responsive.

