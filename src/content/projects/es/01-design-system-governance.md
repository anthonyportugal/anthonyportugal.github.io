---
title: 'Gobernanza de un design system para una red educativa global'
summary: 'Audité una librería de UI compartida en Vue/Nuxt, creé un generador interactivo de temas WCAG AA e impulsé el paso a compound components y tokens DTCG multinivel con releases SemVer.'
category: 'Design systems'
role: 'Ingeniero frontend (SSR)'
organization: 'CSTI · cliente de educación superior global'
period: '2026'
metric:
  value: 'DTCG · AA'
  label: 'generador de temas en vivo y Storybook con SemVer'
metrics:
  - value: '3'
    label: 'niveles de tokens: core, semántico, componente'
  - value: 'WCAG AA'
    label: 'validación automática de contraste y staging SemVer'
tags: ['Vue', 'Nuxt', 'TypeScript', 'Tokens DTCG', 'WCAG AA', 'Storybook']
order: 1
---

## Contexto

Los equipos de producto de una red global de educación superior compartían una librería transversal de UI en Vue y Nuxt cuyos tokens, APIs de componentes y ciclo de publicación habían crecido sin una gobernanza uniforme.

## Arquitectura y decisiones clave

- **Auditoría y hoja de ruta:** Evalué el estado de la librería transversal y de los tokens existentes para presentar una arquitectura y ejemplos de referencia alineados a estándares **DTCG** y **WCAG AA**.
- **Generador interactivo de temas y accesibilidad:** Diseñé e implementé una herramienta estilo Material con previsualización en tiempo real de combinaciones de tokens y validación automática de contraste **WCAG AA**.
- **Jerarquía de tokens en tres niveles:** Estructuré tokens core, semánticos y de componente para alinear Figma con código.
- **Compound Components y habilitación técnica:** Redacté guías de patrones de construcción (Compound Components e Inversión de Control) e impartí sesiones de capacitación para los equipos frontend.
- **Ingeniería de releases:** Definí estrategia de ramas, entornos Staging/Pre-release, versionado SemVer y despliegues aislados de Storybook.

## Impacto

Los equipos pasaron a publicar cambios de UI de forma predecible, con validación temprana de accesibilidad al definir temas y una base compartida entre proyectos Vue/Nuxt.
