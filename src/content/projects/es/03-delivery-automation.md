---
title: 'Entrega automatizada y un frontend más rápido'
summary: 'Pipelines de GitLab CI/CD, un design system unificado en WidgetBook y una migración a Vite que redujo a la mitad el tiempo de build.'
category: 'DevOps y DesignOps'
role: 'Tech lead · ingeniero full stack'
organization: 'FractalUp'
period: '2021 – 2026'
metric:
  value: '−80 %'
  label: 'despliegues manuales'
metrics:
  - value: '+40 %'
    label: 'velocidad del frontend'
  - value: '−50 %'
    label: 'tiempo de build tras pasar a Vite'
tags: ['GitLab CI/CD', 'Docker', 'AWS', 'Vite', 'WidgetBook']
order: 3
---

## Contexto

Los bundlers legacy, los despliegues manuales y la duplicación de componentes ralentizaban la entrega diaria de los equipos web y multiplataforma.

## Arquitectura y decisiones clave

- **Migración a Vite y ECMAScript moderno:** Refactoricé módulos legacy de Vue 2 y migré proyectos hacia **Vite**.
- **Design System unificado en WidgetBook:** Creé primitivas reutilizables documentadas en WidgetBook para estandarizar la interfaz entre squads.
- **Automatización CI/CD:** Implementé pipelines con **GitLab CI/CD**, **Docker** y **AWS** para eliminar pasos manuales repetitivos.
- **Motores core de alto rendimiento:** Desarrollé motores de formularios dinámicos y rúbricas en Vue y TypeScript para ~200 usuarios concurrentes con cargas menores a 2 segundos.

## Impacto

**−50 %** en tiempo de build, **−30 %** de consumo de memoria, **−80 %** en despliegues manuales y **+40 %** en velocidad de entrega frontend.
