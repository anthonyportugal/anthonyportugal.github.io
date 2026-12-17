---
title: 'Un solo código en Flutter para cinco plataformas'
summary: 'Como tech lead, llevé el producto a Flutter y dirigí un equipo de unos siete ingenieros, con Clean Architecture desde los módulos core.'
category: 'Multiplataforma'
role: 'Tech lead y software project manager'
organization: 'FractalUp'
period: '2024 – 2026'
metric:
  value: '5 plataformas'
  label: 'Android, iOS, Windows, Linux, macOS'
metrics:
  - value: '~7'
    label: 'ingenieros a cargo'
  - value: '−30 %'
    label: 'deuda técnica'
tags: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'GraphQL', 'Clean Architecture']
order: 2
---

## Contexto

Entregar capacidades consistentes en móvil y escritorio exigía consolidar esfuerzos dispersos en una sola arquitectura mantenible mientras se escalaba un equipo de alrededor de 7 desarrolladores.

## Arquitectura y decisiones clave

- **Base multiplataforma en Flutter:** Lideré la transición hacia Flutter, definí los módulos core y configuré flavors (`dev`, `stage`, `prod`) para **Android, iOS, Windows, Linux y macOS**.
- **Clean Architecture y SOLID:** Apliqué límites estrictos entre lógica de dominio, persistencia local (`Drift`), estado (`Riverpod`) y capa `GraphQL`, elevando la testeabilidad del sistema.
- **Módulos de alta complejidad:** Diseñé un gestor de archivos tipo "Google Drive" y un módulo RBAC con arquitectura basada en colas para evitar bloqueos en el hilo principal.
- **Dominios funcionales clave:** Construimos los módulos de Personalización, Formularios, Rúbricas, Procesos, Roles, Gestión de Archivos y Proyectos.
- **Liderazgo técnico:** Dirigí a ~7 desarrolladores, realicé entrevistas técnicas y guié el onboarding de 3 ingenieros clave.

## Impacto

Una única base de código desplegada en cinco plataformas de escritorio y móvil, reduciendo la deuda técnica en un **30 %**.
