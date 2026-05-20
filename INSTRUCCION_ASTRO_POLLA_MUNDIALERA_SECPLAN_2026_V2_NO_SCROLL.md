# Polla Mundialera SECPLAN 2026 — Instrucción Astro V2 corregida

## 0. Corrección crítica de dirección

La Polla Mundialera SECPLAN 2026 **no debe construirse como una landing page de scroll vertical**.

No queremos una página donde el header tenga botones que simplemente hagan `scrollIntoView()` hacia secciones apiladas hacia abajo. Eso ya lo sabemos hacer y no sirve para esta experiencia.

La intención correcta es construir un **sitio web por pantallas/rutas/secciones autónomas**, donde cada ítem del top bar abre una vista distinta, con su propia lógica, fondo, color, assets, animaciones, CSS y JS.

La navegación debe sentirse como una app/juego web:

- Inicio
- Predicciones
- Reglas
- Estadísticas / Data Center
- Partido de la Fecha
- Ver Otros / Ranking
- Admin

Cada sección puede tener scroll interno si el contenido es largo, pero **la página principal no debe sentirse como un template de scroll down**.

---

## 1. Principio rector

Este proyecto es hobby, diversión y laboratorio técnico.

No tiene la presión reputacional de Bergerac ni de un cliente institucional. Por lo mismo, se permite jugar más fuerte con:

- animaciones grandes;
- transiciones de pantalla;
- sonidos opcionales;
- selector de personaje tipo arcade;
- fondos por sección;
- microinteracciones;
- botones exagerados;
- dashboards deportivos;
- ranking competitivo;
- bromas internas;
- modos automáticos de predicción.

Pero la arquitectura debe ser seria.

La gracia es usar un proyecto divertido para practicar todo lo aprendido en Astro, GSAP, arquitectura modular, data layer, assets, rutas, componentes, backend y estado compartido.

---

## 2. Qué NO hacer

No hacer esto:

```txt
index.astro
  Hero
  Reglas
  Predicciones
  Estadísticas
  Ranking
  Admin
```

No hacer un archivo gigante.
No hacer una landing con anclas.
No hacer botones del header que solo bajen a una sección.
No cargar todo el sitio como una sola página pesada.
No mezclar todos los estilos en un solo CSS.
No meter todas las animaciones en un único archivo JS.
No dejar la lógica de scoring dentro de un componente visual.
No dejar las predicciones de los demás visibles antes de que el usuario confirme.

---

## 3. Qué SÍ hacer

Construir un sitio Astro modular por rutas o vistas separadas.

Opción preferida:

```txt
src/pages/
  index.astro
  predicciones.astro
  reglas.astro
  estadisticas.astro
  partido-fecha.astro
  ranking.astro
  admin.astro
```

Cada ruta debe importar su propia sección principal:

```txt
src/components/views/
  HomeView.astro
  PredictionsView.astro
  RulesView.astro
  StatsView.astro
  MatchDayView.astro
  RankingView.astro
  AdminView.astro
```

Cada sección debe poder tener:

```txt
src/styles/views/
  home.css
  predicciones.css
  reglas.css
  estadisticas.css
  partido-fecha.css
  ranking.css
  admin.css

src/scripts/views/
  homeMotion.ts
  prediccionesMotion.ts
  reglasMotion.ts
  estadisticasMotion.ts
  partidoFechaMotion.ts
  rankingMotion.ts
  adminMotion.ts
```

La navegación superior debe usar rutas reales o router interno, no scroll.

---

## 4. Arquitectura Astro propuesta

```txt
src/
  pages/
    index.astro
    predicciones.astro
    reglas.astro
    estadisticas.astro
    partido-fecha.astro
    ranking.astro
    admin.astro

  layouts/
    MainLayout.astro
    GameLayout.astro

  components/
    layout/
      TopBar.astro
      AppShell.astro
      PageTransition.astro
      SectionFrame.astro

    views/
      HomeView.astro
      PredictionsView.astro
      RulesView.astro
      StatsView.astro
      MatchDayView.astro
      RankingView.astro
      AdminView.astro

    intro/
      TrophyIntro.astro
      ArcadeStartPanel.astro

    character-select/
      CharacterSelectIsland.tsx
      CharacterCard.astro
      CharacterSheet.astro
      CharacterConfirmModal.tsx

    predictions/
      PredictionWizardIsland.tsx
      GroupNavigator.tsx
      MatchPredictionRow.tsx
      AutoFillControls.tsx
      GroupWinnersPicker.tsx
      ReviewPredictions.tsx
      PredictionLockNotice.astro

    rules/
      RulesCard.astro
      ScoringTable.astro
      LoneWolfExplainer.astro

    stats/
      DataCenterIsland.tsx
      OddsProbabilityPanel.tsx
      CommunityTrendChart.tsx
      AutoFillExplanation.astro

    match-day/
      MatchDayHero.astro
      TeamVsTeamCard.astro
      StadiumPanel.astro
      KeyPlayerPanel.astro
      CountdownIsland.tsx

    ranking/
      RankingGate.astro
      RankingIsland.tsx
      OtherPredictionsTable.tsx
      ScoreBreakdownCard.tsx

    admin/
      AdminPanelIsland.tsx
      ResultsManager.tsx
      ApiSyncStatus.tsx
      ExportDataPanel.tsx

    common/
      Button.astro
      CTAButton.astro
      Badge.astro
      GlassCard.astro
      Modal.tsx
      Toast.tsx

  data/
    worldcup/
      groups.ts
      teams.ts
      matches.ts
      stadiums.ts
      schedule.ts
    secplan/
      participants.ts
      aliases.ts
      characterStats.ts
    odds/
      mockOdds.ts
      oddsSnapshots.ts
    rules/
      scoringRules.ts
      achievements.ts

  features/
    auth-gate/
      confirmationGate.ts
      visibilityRules.ts
    autofill/
      randomAutofill.ts
      probabilityAutofill.ts
      oddsToProbability.ts
    scoring/
      scoringEngine.ts
      scoringTypes.ts
      loneWolf.ts
      scoring.test.ts
    predictions/
      predictionStore.ts
      predictionValidation.ts
      predictionLock.ts
    ranking/
      rankingEngine.ts
      rankingTypes.ts
    realtime/
      realtimeClient.ts
      mockRealtimeClient.ts
      supabaseRealtimeClient.ts

  services/
    backend/
      backendMode.ts
      supabaseClient.ts
      mockBackend.ts
    storage/
      localStorageService.ts
      syncQueue.ts
    api/
      resultsProvider.ts
      oddsProvider.ts
      fixtureProvider.ts
      normalizedMatchData.ts

  styles/
    global.css
    tokens.css
    typography.css
    layout.css
    views/
      home.css
      predicciones.css
      reglas.css
      estadisticas.css
      partido-fecha.css
      ranking.css
      admin.css

  scripts/
    pageTransitions.ts
    commonMotion.ts
    views/
      homeMotion.ts
      prediccionesMotion.ts
      reglasMotion.ts
      estadisticasMotion.ts
      partidoFechaMotion.ts
      rankingMotion.ts
      adminMotion.ts

  assets/
    images/
      logo/
      participants/
      flags/
      stadiums/
      players/
      backgrounds/
      ui/
```

---

## 5. Navegación superior

El top bar debe ser persistente y debe cambiar de sección.

Ejemplo:

```txt
[Inicio] [Predicciones] [Reglas] [Estadísticas] [Partido Fecha] [Ver Otros] [Admin]
```

Comportamiento esperado:

- `Inicio` abre la pantalla inicial.
- `Predicciones` abre selección de personaje + wizard.
- `Reglas` abre reglas de puntaje.
- `Estadísticas` abre Data Center.
- `Partido Fecha` abre Match Center.
- `Ver Otros` abre ranking/resultados ajenos, pero solo si el usuario confirmó.
- `Admin` abre panel de carga y sincronización.

No usar anclas tipo `#reglas` para bajar en la misma página.

En Astro se puede resolver con rutas reales:

```astro
<a href="/">Inicio</a>
<a href="/predicciones">Predicciones</a>
<a href="/reglas">Reglas</a>
<a href="/estadisticas">Estadísticas</a>
<a href="/partido-fecha">Partido Fecha</a>
<a href="/ranking">Ver Otros</a>
<a href="/admin">Admin</a>
```

O con un router interno si se quiere sensación más app, pero la arquitectura debe seguir separada por módulos.

---

## 6. Fondos y lenguaje visual por sección

Cada sección debe tener identidad propia.

Ejemplo:

```txt
Inicio: verde cancha + dorado copa.
Predicciones: dorado/naranjo arcade.
Reglas: violeta/azul profundo.
Estadísticas: azul data center.
Partido Fecha: rojo/azul enfrentamiento.
Ranking: dorado competitivo.
Admin: gris técnico.
```

Esto es clave porque permite que cada sección tenga personalidad y no se sienta como una landing homogénea.

---

## 7. Flujo de usuario

## 7.1 Entrada

1. Usuario abre el sitio.
2. Ve pantalla de inicio mundialera.
3. Presiona CTA.
4. Va a `Predicciones`.
5. Elige personaje estilo arcade.
6. Llena marcadores.
7. Puede usar auto-relleno.
8. Puede modificar resultados manualmente.
9. Confirma.
10. Se bloquean sus predicciones.
11. Se desbloquea `Ver Otros`.

---

## 7.2 Regla de bloqueo anti-copia

Esta es una regla central del proyecto.

Antes de confirmar:

```txt
El usuario NO puede ver predicciones de otros participantes.
El usuario NO puede ver distribución comunitaria real de resultados.
El usuario NO puede ver tabla de apuestas ajenas.
```

Después de confirmar:

```txt
El usuario SÍ puede ver predicciones de otros participantes.
El usuario SÍ puede ver tendencias comunitarias.
El usuario SÍ puede ver ranking completo.
```

Objetivo:

- motivar a participar;
- evitar copia;
- evitar que las predicciones de otros influyan;
- transformar el desbloqueo en recompensa.

Implementar en:

```txt
src/features/auth-gate/confirmationGate.ts
src/features/auth-gate/visibilityRules.ts
```

Ejemplo:

```ts
export function canViewOtherPredictions(user: Participant): boolean {
  return Boolean(user.confirmedAt && user.isLocked);
}
```

---

## 8. Predicciones manuales y automáticas

La sección `Predicciones` debe permitir tres formas de llenado:

### 8.1 Manual

El usuario escribe cada marcador.

```txt
México 2 - 1 Sudáfrica
```

### 8.2 Random divertido

El sistema tira marcadores aleatorios.

Debe tener lógica simple pero creíble:

- no abusar de marcadores 7-6;
- favorecer resultados bajos;
- permitir sorpresas ocasionales;
- permitir empates.

Archivo:

```txt
src/features/autofill/randomAutofill.ts
```

### 8.3 Según estadística / probabilidades

El sistema propone resultados usando probabilidades externas o importadas.

Posibles fuentes:

- cuotas de casas de apuestas;
- dataset manual CSV;
- proveedor de odds API;
- probabilidades cargadas por admin;
- modelo propio simple.

No hacer scraping directo desde el frontend.
No depender de Coolbet directo desde navegador.
No quemar una dependencia ilegal o frágil.

Mejor arquitectura:

```txt
Proveedor / CSV / API
        ↓
Servicio backend/cacheado
        ↓
Supabase odds_snapshots
        ↓
Frontend Astro
        ↓
Autofill estadístico
```

---

## 9. Cómo transformar cuotas en probabilidad

Si se usan cuotas decimales:

```txt
probabilidad implícita = 1 / cuota
```

Ejemplo:

```txt
Cuota 2.00 = 50%
Cuota 1.50 = 66.6%
Cuota 4.00 = 25%
```

Luego hay que ajustar por margen de casa de apuestas, porque las probabilidades suman más de 100%.

Ejemplo simple:

```ts
export function normalizeImpliedProbabilities(decimalOdds: number[]) {
  const raw = decimalOdds.map(odd => 1 / odd);
  const total = raw.reduce((sum, p) => sum + p, 0);
  return raw.map(p => p / total);
}
```

Esto permite transformar cuotas en base estadística para auto-relleno.

---

## 10. Auto-relleno estadístico

Archivo:

```txt
src/features/autofill/probabilityAutofill.ts
```

La función debe recibir:

```ts
type MatchProbability = {
  matchId: string;
  homeWin: number;
  draw: number;
  awayWin: number;
  over25?: number;
  under25?: number;
  bothTeamsScore?: number;
};
```

Y devolver:

```ts
type SuggestedScore = {
  matchId: string;
  homeScore: number;
  awayScore: number;
  confidence: number;
  mode: "probability";
};
```

La lógica debe:

- elegir tendencia según probabilidad;
- usar distribución de goles razonable;
- evitar marcadores absurdos;
- permitir sorpresas con baja probabilidad;
- guardar una explicación simple.

Ejemplo de explicación:

```txt
Se sugiere 2-1 porque el local aparece como favorito y la probabilidad de over 2.5 es media.
```

---

## 11. Edición antes de confirmar

Mientras el usuario no confirme:

- puede cambiar personaje;
- puede cambiar marcadores;
- puede usar random;
- puede usar estadística;
- puede revisar;
- puede borrar;
- puede volver a empezar.

Después de confirmar:

- predicciones bloqueadas;
- se guarda `confirmedAt`;
- se guarda `isLocked = true`;
- se desbloquean otros resultados;
- solo admin puede corregir excepcionalmente.

---

## 12. Vistas principales

## 12.1 Inicio

Ruta:

```txt
/
```

Objetivo:

- impacto inicial;
- copa;
- título;
- sensación arcade/mundialera;
- CTA a predicciones.

No debe tener todas las secciones abajo.

---

## 12.2 Predicciones

Ruta:

```txt
/predicciones
```

Debe incluir:

- selección de personaje;
- wizard Grupo A–L;
- auto-relleno random;
- auto-relleno estadístico;
- review;
- confirmación;
- autosave.

Esta será probablemente la sección más compleja.

---

## 12.3 Reglas

Ruta:

```txt
/reglas
```

Debe explicar:

- resultado exacto;
- tendencia;
- The Lone Wolf;
- grupos;
- bloqueo anti-copia;
- edición antes de confirmar.

---

## 12.4 Estadísticas / Data Center

Ruta:

```txt
/estadisticas
```

Debe mostrar:

- probabilidades disponibles;
- explicación del auto-relleno;
- fuente de datos;
- tendencias desbloqueables;
- gráficos;
- datos de fixture.

Antes de confirmar, no mostrar tendencias reales de otros jugadores.

---

## 12.5 Partido de la Fecha

Ruta:

```txt
/partido-fecha
```

Debe mostrar:

- próximo partido o partido destacado;
- banderas;
- estadio;
- horario Chile;
- figura de cada equipo;
- probabilidad estadística;
- predicción del usuario;
- tendencia comunitaria solo si está desbloqueada.

---

## 12.6 Ver Otros / Ranking

Ruta:

```txt
/ranking
```

Antes de confirmar:

```txt
Pantalla bloqueada con mensaje divertido.
```

Después de confirmar:

- ranking;
- predicciones de otros;
- desglose de puntaje;
- The Lone Wolf;
- logros;
- historial.

---

## 12.7 Admin

Ruta:

```txt
/admin
```

Debe permitir:

- cargar resultados reales;
- importar fixture;
- importar cuotas/probabilidades;
- exportar JSON/CSV;
- recalcular puntajes;
- desbloquear participante excepcionalmente;
- ver estado de API/sync.

---

## 13. Estado y persistencia

V1:

- LocalStorage.
- Mock data.
- Export JSON.

V2:

- Supabase.
- Realtime ranking.
- Admin real.
- Tabla compartida.

Estado mínimo:

```ts
export type UserPredictionState = {
  participantId: string;
  characterId: string;
  predictions: MatchPrediction[];
  groupPredictions: GroupPrediction[];
  confirmedAt?: string;
  isLocked: boolean;
};
```

---

## 14. Backend recomendado

No conviene que cada navegador consulte resultados minuto a minuto ni cuotas externas.

Arquitectura correcta:

```txt
API externa / carga manual
        ↓
serverless function / cron / script admin
        ↓
Supabase
        ↓
frontend Astro
        ↓
ranking realtime
```

Para hobby, partir así:

```txt
Modo manual + Supabase Free
```

Luego mejorar:

```txt
Proveedor de resultados + proveedor de odds + cache
```

---

## 15. Tablas Supabase sugeridas

```sql
participants
- id
- name
- alias
- character_id
- created_at
- confirmed_at
- is_locked

matches
- id
- match_number
- group_code
- stage
- home_team_id
- away_team_id
- kickoff_at
- venue_id
- status
- official_home_score
- official_away_score

predictions
- id
- participant_id
- match_id
- home_score
- away_score
- created_at
- updated_at
- locked_at

group_predictions
- id
- participant_id
- group_code
- first_place_team_id
- second_place_team_id
- updated_at

odds_snapshots
- id
- match_id
- provider
- home_win_probability
- draw_probability
- away_win_probability
- over25_probability
- captured_at

score_history
- id
- participant_id
- total
- breakdown_json
- calculated_at

achievements
- id
- participant_id
- achievement_code
- unlocked_at
```

---

## 16. Motor de scoring

Archivo:

```txt
src/features/scoring/scoringEngine.ts
```

Reglas:

```txt
Resultado exacto: 3 puntos
Tendencia correcta: 1 punto
The Lone Wolf: 5 puntos en vez de 3
1° de grupo correcto: 1 punto
2° de grupo correcto: 3 puntos
```

Importante:

The Lone Wolf no es 3+5. Es 5 en vez de 3.

El motor debe ser puro y testeable.

---

## 17. Animaciones

Usar GSAP o Motion para:

### Transición de páginas

- fade/blur entre vistas;
- panel entra desde el costado;
- background cambia de color;
- topbar mantiene continuidad.

### Inicio

- copa aparece;
- luces de estadio;
- título armado por bloques;
- CTA con pulso.

### Predicciones

- personajes entran como arcade;
- tarjeta seleccionada golpea con escala;
- wizard cambia de grupo con slide;
- autosave con microfeedback;
- confirmación con confeti.

### Estadísticas

- barras crecen;
- números cuentan;
- gráficos aparecen con reveal.

### Ranking

- posiciones se reordenan;
- top 3 tiene destaque;
- desbloqueo con animación.

---

## 18. Assets futuros

El usuario entregará después:

```txt
src/assets/images/participants/
src/assets/images/flags/
src/assets/images/stadiums/
src/assets/images/players/
src/assets/images/logo/
src/assets/images/backgrounds/
```

No bloquear el desarrollo si aún no existen.

Usar placeholders:

- iniciales para participantes;
- banderas abstractas;
- fondos generativos;
- tarjetas mock.

---

## 19. Criterios de aceptación V1 corregida

La V1 correcta debe cumplir:

1. No es landing scroll.
2. Tiene topbar con navegación por vistas/rutas.
3. Cada vista tiene identidad visual propia.
4. `Predicciones` funciona como pantalla autónoma.
5. Hay selección de personaje.
6. Hay wizard Grupo A–L.
7. Hay auto-relleno random.
8. Hay auto-relleno estadístico mock.
9. Usuario puede modificar antes de confirmar.
10. Al confirmar, se bloquean predicciones.
11. Al confirmar, se desbloquea `Ver Otros`.
12. `Ranking` bloqueado antes de confirmar.
13. `Estadísticas` no revela tendencias comunitarias antes de confirmar.
14. Scoring separado de UI.
15. Estilos y scripts separados por sección.
16. Datos separados de componentes.
17. Preparado para Supabase.
18. Responsive móvil.
19. Export JSON/CSV preparado.
20. README claro para ejecutar y entender arquitectura.

---

## 20. Prompt operativo para Codex

Construye la Polla Mundialera SECPLAN 2026 como un sitio Astro modular por pantallas, no como una landing page de scroll vertical. La navegación superior debe abrir vistas/rutas autónomas: Inicio, Predicciones, Reglas, Estadísticas/Data Center, Partido de la Fecha, Ver Otros/Ranking y Admin. Cada vista debe tener su propio componente principal, estilos, animaciones y lógica desacoplada.

La sección Predicciones debe permitir elegir personaje estilo arcade, completar resultados por grupos A–L, usar auto-relleno random, usar auto-relleno estadístico basado en probabilidades mock o importadas, modificar todo antes de confirmar y bloquear edición después de confirmar. La sección Ver Otros/Ranking debe permanecer bloqueada hasta que el usuario confirme sus propias predicciones, para evitar copia y mantener la gracia del juego. Solo después de confirmar se desbloquean predicciones ajenas, tendencias comunitarias y ranking completo.

El proyecto debe funcionar primero en modo local/mock con LocalStorage y exportación JSON. Luego debe quedar preparado para Supabase Free, ranking realtime, carga admin de resultados, snapshots de probabilidades/cuotas, recalculo de puntajes y posible integración con proveedor externo de resultados/odds mediante backend/cache, no desde el navegador.

Usar Astro como arquitectura principal, TypeScript para lógica, GSAP o Motion para transiciones y microanimaciones, y separar claramente datos, UI, estilos, scripts, scoring, auto-relleno, ranking y backend. El sitio debe ser divertido, arcade, mundialero y exagerado en animaciones, pero técnicamente ordenado.

---

## 21. Nota final

La diferencia clave respecto al primer HTML es esta:

```txt
Antes: maqueta tipo landing con secciones apiladas.
Ahora: sitio tipo app/juego, por pantallas autónomas.
```

Esa corrección es estructural y debe respetarse desde el inicio del proyecto.
