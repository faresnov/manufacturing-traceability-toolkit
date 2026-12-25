# Manufacturing Traceability Toolkit

**Trace manufacturing records and investigate missing, duplicate or conflicting operations.** Synthetic examples support repeatable validation.

[![Automated release](https://github.com/faresnov/manufacturing-traceability-toolkit/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/manufacturing-traceability-toolkit/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/manufacturing-traceability-toolkit?include_prereleases)](https://github.com/faresnov/manufacturing-traceability-toolkit/releases)

## Start here

[Product overview and worked example](https://faresnov.com/software/manufacturing-traceability-toolkit) · [Versioned release v0.2.0](https://github.com/faresnov/manufacturing-traceability-toolkit/releases/tag/v0.2.0) · [Technical guide](docs/ENGINEERING_GUIDE.md)

**Documented fictional example:** Complete fictional unit: **1** · Skipped assembly; failed inspection: **DEMO-002** · Missing inspection: **DEMO-003**.

The supplied sample demonstrates different failure modes. It does not make product-release decisions or infer the history of serials not present.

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

[All ten software projects and worked examples](https://faresnov.com/engineering#catalog) · [Report an issue](https://github.com/faresnov/manufacturing-traceability-toolkit/issues) · [Contribution guide](CONTRIBUTING.md). Please use only fictional reproductions when filing issues.

## Faresnov Engineering ecosystem

Part of [Faresnov Engineering](https://faresnov.com/engineering), an independent collection of practical open-source analysis tools. Use [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) for test-attempt analytics and an imported unit's test history; this toolkit focuses on route/operation event integrity. Inputs remain separate. See the [software catalog](https://faresnov.com/engineering) for repositories, demos and tutorials.

## Cite this software

Al-Shubeilat, F. (2026). *Manufacturing Traceability Toolkit* (v0.2.0) [Computer software]. [Versioned source release](https://github.com/faresnov/manufacturing-traceability-toolkit/releases/tag/v0.2.0). Use [CITATION.cff](CITATION.cff) and [ORCID 0009-0005-3147-0691](https://orcid.org/0009-0005-3147-0691) to identify the author and exact version. No DOI is asserted for this release.
