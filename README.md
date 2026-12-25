# Manufacturing Traceability Toolkit

Reconstruct serial-number histories, detect duplicate event IDs, missing route stages, out-of-order events and failed operations from a generic event stream.

An independently written, MIT-licensed portfolio project by [Fares Al-Shubeilat](https://faresnov.com). This repository contains only original code and synthetic examples; no employer or research participant records.

## Quick start

Node.js 20+; no package installation required.

```sh
node demo.mjs
node --test
```

The demo reads the supplied synthetic example. Adapt the exported functions to your own authorized data. This is an educational analysis tool, not a certified inspection, validation or release system.

## Input & output

Supply a required ordered `route` and `events` with unique IDs, serials, stations, timestamps and PASS/FAIL status. Input order does not matter; timestamps establish event order. Duplicate IDs are reported and excluded after first occurrence, latest station status is used, and skipped stages are flagged. Events with equal timestamps use ID ordering; use unique timestamps where order matters. 

## License

MIT. Contributions and issue reports welcome.
