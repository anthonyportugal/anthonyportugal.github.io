---
title: 'Design system governance for a global education network'
summary: 'Audited a shared Vue/Nuxt UI library, built an interactive WCAG AA theme generator, and drove the shift to compound components and DTCG multi-level tokens with SemVer releases.'
category: 'Design systems'
role: 'Frontend engineer (SSR)'
organization: 'CSTI · global higher-education client'
period: '2026'
metric:
  value: 'DTCG · AA'
  label: 'live theme generator & predictable SemVer Storybook'
metrics:
  - value: '3'
    label: 'token levels: core, semantic, component'
  - value: 'WCAG AA'
    label: 'automated contrast validation & SemVer staging'
tags: ['Vue', 'Nuxt', 'TypeScript', 'DTCG tokens', 'WCAG AA', 'Storybook']
order: 1
---

## Context

Product teams across a global higher-education network shared a cross-product Vue and Nuxt UI library whose tokens, component APIs, and release cadence had grown inconsistently over time.

## Architecture & Key Decisions

- **Design system audit & roadmap:** Evaluated the shared UI library and existing token set, defining an architecture roadmap aligned with **DTCG** and **WCAG AA** standards.
- **Interactive theme & contrast generator:** Built a live Material-style theme builder allowing teams to preview token combinations in real time with automatic **WCAG AA** contrast validation before shipping.
- **Three-tier token hierarchy:** Structured core, semantic, and component tokens to keep Figma and production code speaking the same contract.
- **Compound components & enablement:** Authored engineering guides on Compound Components and Inversion of Control, and led technical enablement sessions for frontend teams.
- **Release engineering:** Defined branching rules, staging/pre-release channels, semantic versioning (SemVer), and isolated Storybook deployments.

## Impact

Teams gained predictable, versioned UI releases, automated accessibility guardrails at theme-authoring time, and a shared architectural baseline across Vue/Nuxt products.
