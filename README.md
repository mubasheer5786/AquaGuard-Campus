# AquaGuard Campus — Interactive Prototype

## Run
Open `index.html` in a browser. Internet is required for the Chart.js CDN graph library.

## How to use
1. Select a campus building.
2. Enter flow rate (L/min), pipeline pressure (bar), daily water usage (litres), and suspected leak duration (minutes).
3. Click **Analyse readings**.
4. The dashboard displays a normal/possible leak result, updates two graphs, and adds the entry to reading history.
5. Click **Fill sample values** to populate an example leak scenario.
6. Click **Clear history** to reset the demo.

## Demo detection rule
A possible leak is flagged when flow > 25 L/min OR pressure < 1.5 bar. These are illustrative thresholds and need calibration against real campus data.

## Estimated excess water
For a flagged reading, estimated excess flow is calculated as:
max(flow rate - 12.4 L/min, 0) × suspected duration in minutes.
This is a rough demonstration estimate, not a measured leak volume.

## Technology
HTML, CSS, JavaScript and Chart.js for graphs.

## Limitations
Manual inputs are used; there are no connected IoT sensors, database, real-time telemetry or trained ML model. Data is held in browser memory and resets on page reload. The graphs show only entries made during the current session.
