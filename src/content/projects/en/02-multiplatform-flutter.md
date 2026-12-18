---
title: 'One Flutter codebase for five platforms'
summary: 'As tech lead, moved the product to Flutter and led a team of about seven engineers, with Clean Architecture from the core modules up.'
category: 'Multiplatform'
role: 'Tech lead & software project manager'
organization: 'FractalUp'
period: '2024 – 2026'
metric:
  value: '5 platforms'
  label: 'Android, iOS, Windows, Linux, macOS'
metrics:
  - value: '~7'
    label: 'engineers led'
  - value: '−30%'
    label: 'technical debt'
tags: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'GraphQL', 'Clean Architecture']
order: 2
---

## Context

Delivering consistent product capabilities across mobile and desktop platforms required consolidating fragmented efforts into a single, maintainable architecture while scaling a team of ~7 developers.

## Architecture & Key Decisions

- **Multiplatform Flutter foundation:** Led the transition to Flutter, defining core modules and configuring `dev`, `stage`, and `prod` flavors across **Android, iOS, Windows, Linux, and macOS**.
- **Clean Architecture & SOLID:** Enforced clear boundaries between domain logic, persistence (`Drift`), state management (`Riverpod`), and `GraphQL` data sources to improve testability.
- **High-complexity product modules:** Architected a Google-Drive-style file management system and an RBAC module backed by a queue-based pipeline to keep heavy operations off the main UI thread.
- **Core functional domains:** Delivered modules for customization, dynamic forms, rubrics, workflows, roles, file management, and projects.
- **Team leadership:** Led ~7 developers, conducted technical interviews, and onboarded 3 key engineers to align code quality and architectural standards.

## Impact

One codebase shipped reliably across five desktop and mobile targets while cutting technical debt by **30%**.
