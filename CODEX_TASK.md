# MH INTELLIGENCE 1.1 — Misión de reconstrucción

## Contexto

MH Intelligence nació porque MalaHierba AI no necesita otro lector de noticias. Necesita un **Centro de Inteligencia Personal** que convierta información reciente sobre IA y tecnología en criterio y acciones útiles para el universo MalaHierba.

La versión anterior acumuló complejidad, parches y estados de carga defectuosos. Después de dos días corrigiendo sincronización, feeds y ciclos de loading, se tomó una decisión: **reconstruir desde cero, empezando por el flujo mínimo comprobable**.

## Regla principal

NO copiar ni migrar código de la versión anterior.

NO reconstruir todavía briefing con Gemini, análisis estratégico, PWA, caché avanzada, automatizaciones, favoritos, herramientas ni módulos secundarios.

Primero debe funcionar una sola tubería de extremo a extremo.

## Objetivo de la fase 1

Construir la aplicación más básica posible con este flujo:

`noticias.json -> API -> frontend -> tarjeta visible -> botón ACTUALIZAR -> nueva lectura visible`

La aplicación debe permitir comprobar visualmente que una actualización real ocurrió. No basta con mostrar un spinner o cambiar un timestamp ficticio.

## Requisitos funcionales mínimos

1. Crear el proyecto desde cero con una arquitectura pequeña, legible y fácil de depurar.
2. Servir un conjunto simple de noticias desde backend/API.
3. Mostrar las noticias como tarjetas en el frontend.
4. Incluir un botón `ACTUALIZAR`.
5. Al pulsar `ACTUALIZAR`, realizar una nueva petición real al backend.
6. Evitar caché accidental en el endpoint de actualización.
7. Mostrar estados explícitos: reposo, actualizando, éxito y error.
8. El loading SIEMPRE debe terminar mediante `finally` o una estrategia equivalente segura.
9. Mostrar `Última actualización` basada en la respuesta real del servidor.
10. Incluir logs mínimos y útiles en servidor para confirmar cada request.
11. Incluir una forma sencilla de comprobar que dos requests consecutivos sí llegaron al backend, por ejemplo `requestId`, contador o timestamp de servidor.
12. La interfaz debe ser mobile-first y conservar la identidad visual general de MH Intelligence: fondo oscuro, blanco, verde lima/ácido, tipografía fuerte y sensación de terminal/inteligencia. No sobre-diseñar todavía.

## Criterio de terminado

La fase 1 termina solamente cuando:

- la app arranca desde una instalación limpia;
- el frontend carga datos del backend;
- una tarjeta es visible;
- pulsar `ACTUALIZAR` genera una petición nueva;
- la UI sale del loading tanto en éxito como en error;
- la respuesta muestra evidencia verificable de actualización real;
- el build de producción termina correctamente;
- los pasos de ejecución están documentados.

## README obligatorio

Crear un `README.md` bien trabajado. No hacer el típico README genérico generado por plantilla.

Debe incluir títulos claros y buena jerarquía Markdown, y explicar:

- qué es MH Intelligence;
- por qué fue creado;
- el problema real que intenta resolver para MalaHierba AI;
- que el objetivo es transformar ruido informativo en inteligencia útil y acción;
- la decisión de reconstruir 1.1 desde una base mínima y verificable;
- arquitectura actual de la fase 1;
- flujo de datos;
- stack utilizado;
- instalación y ejecución local;
- variables de entorno, si existen;
- scripts disponibles;
- cómo probar manualmente el botón ACTUALIZAR;
- criterio de terminado de la fase actual;
- roadmap por fases, dejando claro que lo futuro NO está implementado todavía.

### Imágenes reales de la app

El README debe reservar y usar una sección visual con **capturas reales de la aplicación construida**, no mockups inventados, no imágenes genéricas y no capturas heredadas de la versión vieja.

Guardar las capturas en una ruta ordenada, por ejemplo:

`docs/images/`

Usarlas dentro del README con títulos o captions que expliquen qué se está viendo.

Si el entorno de ejecución no permite tomar capturas reales de forma fiable, NO inventar archivos ni enlaces rotos. Dejar claramente documentado qué capturas faltan y el procedimiento exacto para agregarlas después de ejecutar la app. Preferir screenshots automatizados con navegador si el entorno lo permite.

## Disciplina de ingeniería

- Mantener pocos archivos y responsabilidades claras.
- No añadir dependencias sin necesidad.
- No meter IA todavía.
- No hacer scraping todavía.
- No agregar cinco módulos porque estaban en el diseño anterior.
- No confundir interfaz bonita con producto funcionando.
- Antes de ampliar, demostrar el flujo mínimo.

## Entrega esperada

Implementar la fase 1 completa en este repositorio. Ejecutar las pruebas o verificaciones disponibles y el build de producción. Documentar qué se hizo, qué se verificó y cualquier limitación real.

La prioridad es una sola: **que MH Intelligence 1.1 tenga un corazón pequeño, visible y que lata de verdad.**
