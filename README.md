# Manufacturing Traceability Toolkit

**Trace manufacturing records and investigate missing, duplicate or conflicting operations.** Synthetic examples support repeatable validation.

[![Automated release](https://github.com/faresnov/manufacturing-traceability-toolkit/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/manufacturing-traceability-toolkit/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/manufacturing-traceability-toolkit?include_prereleases)](https://github.com/faresnov/manufacturing-traceability-toolkit/releases)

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

## Versioned release & technical guide

- [Download source releases](https://github.com/faresnov/manufacturing-traceability-toolkit/releases)
- [Engineering tutorial and input/output reference](docs/ENGINEERING_GUIDE.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)

Current source version: **v0.2.0**.

## Explore related projects

- [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) — Factory-test yield and defect trends
- [Quality Engineering Toolkit](https://github.com/faresnov/quality-engineering-toolkit) — Pareto and corrective-action workflows

[All projects and visual demos](https://faresnov.com/#open-source) · [Report an issue](https://github.com/faresnov/manufacturing-traceability-toolkit/issues) · [Contribution guide](CONTRIBUTING.md). Please use only fictional reproductions when filing issues.

## Faresnov Engineering ecosystem

Part of [Faresnov Engineering](https://faresnov.com/engineering), an independent collection of practical open-source analysis tools. Use [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) for test-attempt analytics and an imported unit's test history; this toolkit focuses on route/operation event integrity. Inputs remain separate. See the [software catalog](https://faresnov.com/engineering) for repositories, demos and tutorials.
