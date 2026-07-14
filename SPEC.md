# RiskAssetStuff Specification

## Paid product being replaced

RiskAssetStuff is a self-hosted alternative to Axonius, JupiterOne, runZero, Device42, and security-asset modules in enterprise GRC suites.

## User pain and pricing/lock-in problem

Security teams pay for connector-count, asset-count, analyst-seat, and retention tiers while inventory remains split across scanners, spreadsheets, and CMDBs. Ownership, criticality, exceptions, and remediation evidence become difficult to export or reconcile.

## Anti-lock-in headline

**Know what you own, who owns it, and what risk remains—without an asset-count tax.**

## Exact user workflows

1. Create, search, filter, sort, inspect, edit, archive, restore, and delete asset records.
2. Track hosts, applications, cloud resources, data stores, owners, environments, criticality, exposure, and last-seen dates.
3. Create findings linked to assets, assign remediation owners, set severity and due dates, and advance status.
4. Record evidence checks, compensating controls, and risk acceptances linked to assets or findings.
5. Review inventory coverage, stale assets, critical exposure, remediation backlog, and risk acceptance analytics.
6. Import/export workspace JSON and CSV, including an audit-ready asset register.
7. Configure workspace settings and retain activity history.

## Data model

Workspace; assets; asset groups; findings; remediation tasks; evidence checks; risk acceptances; owners; activity events. Relations use stable ids and all workflow actions append audit events.

## Must-have screens

Dashboard; Assets; Groups; Findings; Remediation; Evidence; Risk Acceptances; Activity; Settings; import/export and detail inspector views.

## Local/self-hosted behavior

Runs locally with Node.js and atomic JSON persistence, supports a configurable data file, ships realistic seed inventory, needs no paid integrations, and documents trusted reverse-proxy/container deployment.

## Acceptance criteria

- Asset inventory and finding remediation are complete persisted workflows.
- Related evidence and risk acceptance records validate references and remain auditable.
- Search/filter/sort/detail, CRUD, archive/restore, validation, useful states, and computed dashboard metrics work.
- JSON/CSV open-format escape hatches and snapshot import are functional.
- Responsive UI has no fake analytics, dead buttons, or unfinished markers.
- README, MIT license, tests, build scripts, and deployment notes are present.

## Validation commands

`npm install`; `npm run typecheck`; `npm run lint`; `npm test`; `npm run build`; `npm run secret-scan`; marker scan; rendered desktop/mobile smoke workflow.

## GitHub publishing expectations

Set local identity to `JoshuaStorm1017`, scan for secrets, commit on `main`, create public `JoshuaStorm1017/riskassetstuff` if absent, push, and verify visibility.
