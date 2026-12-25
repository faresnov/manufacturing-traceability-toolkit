# Manufacturing Traceability Toolkit: engineering guide

Audit generic manufacturing event histories for missing steps, conflicting IDs, repeated attempts, and incomplete routes.

## 1. Inspect a fictional route

Node.js 20+.

```sh
node demo.mjs examples/sample.json > report.json
node --test
```

Expected: one complete unit; DEMO-002 skips assembly and fails inspection; DEMO-003 has missing inspection. The audit summary and per-unit `stationAttempts` are convenient for data dashboards.

## 2. Schema

JSON object with route: ordered array of unique nonempty station names, and events: array with unique id, serial, station, timestamp (ISO 8601 with timezone) and status PASS or FAIL. Timestamps establish order. Same timestamp uses ID ordering and is flagged for review. First-seen duplicate IDs are retained; conflicting duplicate payloads are separately flagged. Latest status per station determines failed status. Missing or skipped stages, failed final status and conflicting-ID/timestamp uncertainty mean the route is not complete.

## 3. Operational use

Generate stable globally unique event IDs; define a route per valid product recipe and export only authorized data. Use status as an observation, not a product-release decision. A station retry may change its final status, but the attempt count keeps evidence of rework. A route that skipped a required stage remains flagged, even if the stage later passes.

## 4. Edge cases

An identical retransmission is duplicate but does not alter status. Conflicting event IDs and equal timestamps are retained in audit fields and require investigation. Unseen serials are outside the report scope.

## Contribution and privacy

Use only authorized input. Keep real personal, employer and participant records out of issues, pull requests and sample datasets. Reproduce bugs using invented data, include the release version and exact command, and verify changes with the supplied tests. This tool is not certified to make product-release, safety or financial decisions.
