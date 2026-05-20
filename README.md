# Polla Mundialera SECPLAN 2026

Sitio Astro por pantallas, estilo arcade/juego, para predecir el Mundial 2026 con tus amigos. **No es una landing scroll**: cada sección es una ruta autónoma con identidad visual propia, animaciones GSAP, escenas Three.js y lógica desacoplada.

> Hobby + laboratorio técnico. Diversión y arquitectura seria al mismo tiempo.

---

## Stack

| Capa | Tech |
|---|---|
| Framework | Astro 5 (static + Vercel adapter) |
| Islands | React 18 |
| Animación | GSAP (core) + canvas-confetti + Lottie (preparado) |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| Estado | Zustand (con persist en localStorage) |
| Estilos | CSS puro por vista + `tokens.css` global |
| Audio | Howler.js (mute por defecto, toggle persistido) |
| Validación | Zod |
| Tests | Vitest (scoring engine) · Playwright (preparado) |
| Backend | Mock + LocalStorage (V1) · Supabase stubs listos (V2) |

---

## Comandos

```bash
pnpm install               # instalar
pnpm dev                   # dev server en http://localhost:4321
pnpm build                 # build de producción (static + .vercel/output)
pnpm preview               # servir el build local
pnpm test                  # vitest del scoring engine
pnpm lint                  # eslint
pnpm format                # prettier write
```

---

## Estructura

```
src/
├── pages/              7 rutas reales — una por sección
├── layouts/            MainLayout + GameLayout
├── components/
│   ├── layout/         TopBar persistente, AppShell, transiciones
│   ├── views/          7 vistas (Home + Predicciones full, otras esqueleto)
│   ├── intro/          Trofeo 3D + intro arcade
│   ├── character-select/  Selección estilo arcade
│   ├── predictions/    Wizard A-L + autofill + review
│   ├── rules/          Reglas + scoring + lone wolf
│   ├── stats/          Data Center + cuotas a probabilidad
│   ├── match-day/      VS card + estadio 3D + countdown
│   ├── ranking/        Podio 3D + tabla + gate anti-copia
│   ├── admin/          Sync + export JSON
│   └── common/         Button, Modal, Toast, MuteToggle...
├── data/               Datos del Mundial 2026 (48 equipos, 12 grupos, 72 partidos)
├── features/           Lógica pura: scoring, autofill, auth-gate, ranking
├── services/           Backend, storage, API providers
├── stores/             Zustand: predictionStore, audioStore, uiStore...
├── lib/                three/ y audio/ helpers
├── styles/             tokens.css + global.css + views/*.css
├── scripts/            pageTransitions.ts + views/*Motion.ts (GSAP)
└── assets/             Placeholders para futuros assets
```

---

## Las 7 secciones

| Ruta | Identidad visual | Estado |
|---|---|---|
| `/` | Verde cancha + dorado copa | Full · Trofeo 3D + intro arcade + ticker + partículas |
| `/predicciones` | Dorado/naranjo arcade | Full · Wizard A-L + autofill random/estadístico + confirmación con confetti |
| `/reglas` | Violeta/azul profundo | Esqueleto animado · tabla de scoring + Lone Wolf explainer |
| `/estadisticas` | Azul data center | Esqueleto · panel de cuotas → probabilidad + gate anti-copia |
| `/partido-fecha` | Rojo/azul enfrentamiento | Esqueleto · VS card + estadio 3D + countdown |
| `/ranking` | Dorado competitivo | Esqueleto · podio 3D + gate anti-copia |
| `/admin` | Gris técnico | Esqueleto · sync status + export JSON |

---

## Reglas core (codificadas desde el día 1)

### Scoring — `src/features/scoring/scoringEngine.ts`

| Hit | Puntos | Notas |
|---|---|---|
| Resultado exacto | 3 | |
| **The Lone Wolf** | **5** | Sustituye al exacto cuando eres el único que lo acierta. No se suman. |
| Tendencia | 1 | Solo aciertas ganador o empate. |
| 1° de grupo | 1 | |
| 2° de grupo | 3 | |

12 tests vitest cubren los casos: `pnpm test`.

### Anti-copia — `src/features/auth-gate/confirmationGate.ts`

Antes de confirmar, el usuario NO puede ver:
- Predicciones de otros participantes
- Tendencias comunitarias
- Ranking completo

Al confirmar (`confirmAll()` en el store), se setean `confirmedAt + isLocked` y se desbloquea todo lo demás.

---

## Flujo del usuario

1. Abre `/` → trofeo 3D girando + intro arcade.
2. Click "Jugar" → `/predicciones` con transición GSAP.
3. Elige personaje arcade (6 opciones SECPLAN).
4. Wizard grupos A → L. En cada grupo:
   - Edita 6 marcadores manualmente, o
   - Usa 🎲 **Random** (distribución pobreana baja), o
   - Usa 📊 **Estadística** (cuotas mock convertidas a probabilidad).
   - Elige 1° y 2° del grupo.
5. Avanza a Review → ve resumen.
6. "Confirmar y bloquear" → confetti + lock + redirect a `/ranking`.
7. Ranking ahora muestra el podio 3D y permite espiar a los demás.

---

## Persistencia

- Toda la data del usuario va a **localStorage** con namespace `secplan2026::*`.
- Zustand maneja la hidratación con `persist + createJSONStorage`.
- El admin permite exportar el estado completo como JSON.
- Para V2 basta cambiar `PUBLIC_BACKEND_MODE=supabase` en `.env`.

---

## Convenciones

- **Paths con alias**: `@components/*`, `@data/*`, `@features/*`, `@stores/*`, etc. Ver `tsconfig.json`.
- **Cada vista** define su propia paleta como CSS variables locales (`--bg-primary`, `--accent`, `--glow`, `--ink`) que se mapean desde `tokens.css`.
- **Cada vista** importa su propio CSS, su propio motion script y, si necesita, sus propios islands React.
- **Funciones puras** en `features/` (scoring, autofill, gate). Sin side-effects.
- **Side-effects** confinados a `stores/` y `scripts/`.

---

## Cómo agregar una vista nueva

1. `src/pages/<slug>.astro` → usa `MainLayout` con `section="<slug>"`.
2. `src/components/views/<Name>View.astro` → contenedor con clase `.view-<slug>`.
3. `src/styles/views/<slug>.css` → paleta + estilos.
4. `src/scripts/views/<slug>Motion.ts` → animaciones de entrada GSAP.
5. Si necesitas islands, créalas en `src/components/<area>/`.
6. Agrega un entry al array `NAV_ITEMS` en `TopBar.astro`.
7. Si el contenido es sensible (predicciones ajenas, ranking real), envuélvelo con `canViewXxx()` de `auth-gate`.

---

## Lo que queda para V1.1 / V2

- Pulir contenido detallado de Reglas, Estadísticas, Partido Fecha, Ranking, Admin.
- Conectar Supabase real (los stubs están listos).
- Realtime ranking.
- Provider real de odds + results vía backend serverless.
- Assets finales (logos, fotos de participantes, banderas de alta calidad, sonidos arcade).
- Playwright smoke tests.
- PWA / Service Worker.
- i18n si llegara a hacer falta.

---

## Deploy

```bash
pnpm build
# El output queda en .vercel/output — vercel CLI o conectar repo a vercel.com
```

El adapter ya genera la estructura compatible con Vercel Functions/Edge. Si más adelante quieres SSR en alguna ruta, agrega `export const prerender = false;` en el frontmatter del `.astro`.

---

Hecho con 🟢⚽🟡 para el SECPLAN 2026.
