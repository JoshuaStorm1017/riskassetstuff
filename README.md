# RiskAssetStuff

RiskAssetStuff is a free, self-hosted security asset inventory and remediation workspace. It gives security teams a durable register of assets, ownership, criticality, findings, evidence, risk, and remediation history without an asset-count tax.

## Features

- Asset inventory with type, environment, owner, criticality, exposure, source, and last-seen metadata.
- Asset groups, findings, evidence checks, remediation records, and risk state tracking.
- Search, filtering, sorting, detail inspection, CRUD, archive/restore, workflow actions, computed coverage analytics, and audit history.
- JSON/CSV exports plus complete workspace import/export.
- No paid credentials or vendor account required for core workflows.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4202`. Data is persisted atomically in `data/riskassetstuff.json` and can be relocated with `RISKASSETSTUFF_DATA`.

## Scripts

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run secret-scan
```

## Architecture

`server/config.js` defines the asset inventory schema and seeded data; `server/domain.js` owns validation, workflow actions, analytics, and exports; `server/store.js` provides atomic persistence; `server/routes.js` exposes the local API; and `public/` contains the responsive dashboard.

## Self-hosting

Run `npm start` behind a trusted reverse proxy, persist the data file, and set `HOST`, `PORT`, and `RISKASSETSTUFF_DATA`. Asset binaries or scanner exports can remain in existing storage while this app owns normalized metadata and workflow history.

## License

MIT
