---
title: 'Automated delivery and a faster frontend'
summary: 'GitLab CI/CD pipelines, a unified design system in WidgetBook and a Vite migration that halved build times.'
category: 'DevOps & DesignOps'
role: 'Tech lead · full stack engineer'
organization: 'FractalUp'
period: '2021 – 2026'
metric:
  value: '−80%'
  label: 'manual deployments'
metrics:
  - value: '+40%'
    label: 'frontend velocity'
  - value: '−50%'
    label: 'build time after moving to Vite'
tags: ['GitLab CI/CD', 'Docker', 'AWS', 'Vite', 'WidgetBook']
order: 3
---

## Context

Legacy bundler pipelines, manual deployment steps, and duplicated UI primitives slowed iteration across web and multiplatform product teams.

## Architecture & Key Decisions

- **Legacy-to-Vite migration:** Refactored legacy Vue 2 modules to modern ECMAScript and migrated projects from legacy bundlers to **Vite**.
- **Unified Design System in WidgetBook:** Built reusable component primitives documented in WidgetBook so product squads stopped reinventing core UI behaviors.
- **CI/CD & container automation:** Automated build, verification, and release pipelines with **GitLab CI/CD**, **Docker**, and **AWS**.
- **Runtime performance:** Built dynamic form and rubric engines in Vue and TypeScript serving ~200 concurrent users with sub-2-second load times.

## Impact

Cut build times by **50%** and memory usage by **30%**, reduced manual deployments by **80%**, and increased frontend delivery velocity by **40%**.
