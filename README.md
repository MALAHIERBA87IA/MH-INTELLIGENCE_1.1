# MH INTELLIGENCE 1.1

MH Intelligence 1.1 es la reconstrucción limpia del Centro de Inteligencia Personal de MalaHierba AI. Esta fase no intenta ser una plataforma completa: primero demuestra que el corazón mínimo funciona de extremo a extremo y que una actualización real llega al backend.

## ¿Qué es MH Intelligence?

MH Intelligence es un Centro de Inteligencia Personal para MalaHierba AI. Su objetivo es ayudar a convertir señales sobre inteligencia artificial, tecnología y herramientas emergentes en criterio, oportunidades y acciones útiles para el ecosistema MalaHierba AI.

## ¿Por qué existe?

El problema principal no es la falta de información: es el exceso de ruido. MH Intelligence existe para reducir ese ruido informativo y preparar una base donde la información reciente pueda transformarse después en inteligencia útil y acción concreta.

## ¿Por qué reconstruir desde cero?

La primera versión creció rápido y acumuló demasiadas responsabilidades al mismo tiempo: frontend, backend, generación con IA, sincronización, caché, briefing, estados de loading y módulos experimentales. MH Intelligence 1.1 toma ese aprendizaje de producto e ingeniería y vuelve a un núcleo pequeño, verificable y fácil de depurar.

## Objetivo de la Fase 1

El objetivo único de esta fase es comprobar el flujo mínimo:

```text
datos locales DEMO
→ API /api/news
→ frontend
→ tarjetas visibles
→ botón ACTUALIZAR
→ nueva petición real
→ requestId y serverTimestamp visibles
```

No están implementados análisis estratégico, Gemini, briefing, scraping, RSS, favoritos, filtros avanzados, automatizaciones ni PWA.

## Arquitectura

La arquitectura se mantiene deliberadamente pequeña para que sea fácil localizar cada responsabilidad.

```text
MH-INTELLIGENCE_1.1/
├── data/
│   └── noticias.json          # Fuente local DEMO de noticias
├── public/
│   ├── index.html             # Interfaz HTML mobile-first
│   ├── styles.css             # Identidad visual oscura + verde ácido
│   └── assets/app.js          # JS compilado desde TypeScript por npm run build
├── server/
│   └── index.mjs              # Servidor Node mínimo + endpoint GET /api/news
├── src/
│   └── app.ts                 # Fetch, loading, error, renderizado y ACTUALIZAR
├── docs/
│   └── images/                # Ruta reservada para capturas reales
├── package.json
├── tsconfig.json
└── CODEX_TASK.md
```

## Flujo de datos

1. El usuario abre la aplicación servida por `server/index.mjs`.
2. `public/index.html` carga `public/assets/app.js`, compilado desde `src/app.ts`.
3. Al iniciar, el frontend ejecuta `fetch('/api/news', { cache: 'no-store' })`.
4. El backend lee `data/noticias.json` en tiempo de petición.
5. El backend responde con:
   - `noticias`
   - `serverTimestamp`, generado en el servidor
   - `requestId`, generado en el servidor para cada request
6. La interfaz renderiza tarjetas en `FEED DE INTELIGENCIA`.
7. Al pulsar `ACTUALIZAR`, el frontend entra en estado `loading`, hace otra petición real y reemplaza los datos visibles de `ESTADO DEL MOTOR`.
8. El bloque `finally` garantiza que el botón no queda bloqueado eternamente.

## Stack

- Node.js nativo para el servidor HTTP y el endpoint API.
- TypeScript para la lógica del frontend.
- HTML y CSS sin framework para mantener la Fase 1 depurable.
- Sin dependencias externas de producción.

## Instalación

Desde una instalación limpia:

```bash
npm install
npm run build
```

## Ejecución local

```bash
npm run dev
```

La aplicación y la API quedan disponibles en:

```text
http://localhost:8787
http://localhost:8787/api/news
```

Si necesitas otro puerto:

```bash
PORT=3000 npm run dev
```

## Scripts

- `npm run dev`: arranca el servidor Node que sirve la app y la API.
- `npm start`: alias operativo del servidor Node.
- `npm run build`: compila `src/app.ts` hacia `public/assets/app.js` y valida TypeScript.
- `npm run typecheck`: valida TypeScript sin emitir archivos.

## Cómo probar ACTUALIZAR

Prueba manual recomendada:

1. Ejecuta `npm install`.
2. Ejecuta `npm run build`.
3. Ejecuta `npm run dev`.
4. Abre `http://localhost:8787` en el navegador.
5. Verifica que aparece `MH INTELLIGENCE`, la etiqueta `1.1 / FASE 1`, `FEED DE INTELIGENCIA` y al menos una tarjeta.
6. Mira la sección `ESTADO DEL MOTOR` y anota `Request ID` y `Última actualización`.
7. Pulsa `ACTUALIZAR`.
8. Comprueba que el botón muestra `SINCRONIZANDO...` solo durante la petición y vuelve a `ACTUALIZAR`.
9. Comprueba que `Request ID` cambió.
10. Comprueba que `Última actualización` cambió a un timestamp nuevo generado por el servidor.
11. Mira la consola donde corre `npm run dev`: debe aparecer un nuevo log `GET /api/news` por cada actualización.

Prueba rápida desde terminal:

```bash
curl -s http://localhost:8787/api/news
curl -s http://localhost:8787/api/news
```

Los dos JSON deben mostrar `requestId` diferentes y `serverTimestamp` generados en el servidor.

## Estados de interfaz

- `idle / reposo`: estado inicial antes de cargar datos.
- `loading / actualizando`: estado temporal mientras se espera `/api/news`; el botón queda deshabilitado y muestra `SINCRONIZANDO...`.
- `success / éxito`: datos recibidos, tarjetas visibles y diagnóstico actualizado.
- `error`: loading terminado, mensaje visible, botón disponible para reintentar y la interfaz sigue usable.

## Capturas reales de la aplicación

Ruta preparada: `docs/images/`.

En este entorno no se encontró un navegador automatizado disponible (`chromium`, `chromium-browser` o `google-chrome`) para generar capturas reales de forma fiable. Por esa razón no se agregan enlaces a imágenes ni se simulan capturas.

Capturas recomendadas para agregar después:

- `docs/images/feed-inicial.png`: pantalla inicial con `MH INTELLIGENCE`, estado conectado y tarjetas del feed.
- `docs/images/estado-actualizando.png`: botón mostrando `SINCRONIZANDO...` durante una petición.
- `docs/images/estado-motor.png`: sección `ESTADO DEL MOTOR` con `requestId` y `serverTimestamp` visibles.

Procedimiento para capturarlas:

1. Ejecuta `npm install`.
2. Ejecuta `npm run build`.
3. Ejecuta `npm run dev`.
4. Abre `http://localhost:8787` en un navegador real.
5. Usa vista móvil o ancho aproximado de Android.
6. Guarda las capturas en `docs/images/` con los nombres sugeridos.
7. Añade las referencias Markdown al README solo cuando los archivos existan realmente.

## Criterio de terminado

La Fase 1 se considera terminada cuando:

- La app arranca desde una instalación limpia.
- El frontend carga datos reales desde el backend local.
- Existe al menos una tarjeta visible.
- `ACTUALIZAR` genera una nueva petición al backend.
- El estado de loading termina tanto en éxito como en error.
- `requestId` cambia entre peticiones.
- `serverTimestamp` viene del servidor.
- El backend registra cada request en consola.
- El build de producción termina correctamente.
- La ejecución y la prueba manual están documentadas.

## Roadmap

Fases futuras posibles, no implementadas todavía:

- Ingesta de fuentes reales.
- Radar.
- Análisis de relevancia.
- Oportunidades.
- Biblioteca.
- Automatización.
- Inteligencia con modelos de IA.

Estas funciones pertenecen a fases posteriores. La Fase 1 solo implementa el motor mínimo verificable.
