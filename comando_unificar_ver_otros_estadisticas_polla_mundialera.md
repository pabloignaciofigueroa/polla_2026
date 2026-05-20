# COMANDO CODEX — Unificar “Ver otros” + “Estadísticas” en Polla Mundialera SECPLAN 2026

## Objetivo general

Unificar las secciones del header **“Ver otros”** y **“Estadísticas”** en una sola experiencia, porque ambas representan la misma intención funcional:

> El usuario completa sus predicciones y, recién después, puede revisar estadísticas propias, comparaciones con otros participantes y tendencias generales de la polla.

La sección no debe sentirse como un módulo separado de estadísticas frías, sino como una recompensa desbloqueable después de jugar.

---

## Decisión de navegación

Modificar el header/top bar para que exista **una sola sección combinada**.

### Header final sugerido

Mantener este orden:

1. Inicio
2. Equipos
3. Reglas
4. Elección de jugador
5. Predicciones
6. Partido de la fecha
7. Ver otros / Estadísticas
8. Admin

### Instrucción importante

Eliminar el ítem independiente:

```txt
Estadísticas
```

No debe existir como sección separada en el header.

La sección combinada puede llamarse internamente:

```txt
stats
otherPredictions
verOtrosEstadisticas
```

Pero visualmente en el header debe mostrarse como:

```txt
Ver otros / Estadísticas
```

También es aceptable, si el diseño queda más limpio en mobile, mostrarlo como:

```txt
Ver otros
```

Y dentro de la sección usar el título completo:

```txt
Ver otros y estadísticas
```

---

## Comportamiento esperado de la sección

La sección **Ver otros / Estadísticas** debe tener dos estados principales:

1. Estado bloqueado
2. Estado desbloqueado

---

# 1. Estado bloqueado

Mientras el usuario no haya completado sus predicciones, la sección debe estar bloqueada.

El objetivo no es castigar al usuario, sino motivarlo a jugar.

## Condiciones mínimas para desbloquear

La sección se desbloquea solo cuando el jugador haya completado:

- Todos los partidos de fase de grupos con resultado/predicción.
- Primer lugar de cada grupo.
- Segundo lugar de cada grupo.
- Confirmación o guardado válido de sus predicciones.

Si el sistema todavía no tiene implementada la validación completa, crear una función centralizada preparada para eso.

Ejemplo:

```js
function canUnlockStats(userPredictions) {
  const hasAllMatches = checkAllGroupMatchesPredicted(userPredictions);
  const hasGroupWinners = checkAllGroupFirstAndSecondSelected(userPredictions);
  const hasConfirmed = Boolean(userPredictions?.confirmedAt || userPredictions?.isConfirmed);

  return hasAllMatches && hasGroupWinners && hasConfirmed;
}
```

Si aún no existen esas funciones, dejarlas implementadas con nombres claros y comentarios `TODO`, pero NO dispersar la lógica en muchos componentes.

---

## Mensaje del estado bloqueado

Cuando el usuario entre a **Ver otros / Estadísticas** sin haber completado lo necesario, mostrar una pantalla atractiva tipo “locked section”.

### Copy principal sugerido

```txt
Completa tu polla para desbloquear las estadísticas
```

### Copy secundario sugerido

```txt
Para ver las predicciones de otros participantes, tus estadísticas y las tendencias generales, primero debes completar todos los partidos de la fase de grupos y elegir el primero y segundo de cada grupo.
```

### Mensaje motivacional sugerido

```txt
Una vez que confirmes tus predicciones, esta sección se desbloqueará y podrás comparar tus decisiones con las de otros participantes. Ahí empieza la parte entretenida.
```

---

## Botones del estado bloqueado

Agregar dos acciones claras:

### Botón principal

```txt
Ir a predicciones
```

Acción:

- Llevar al usuario a la sección `Predicciones`.

### Botón secundario

```txt
Rellenar por estadística
```

Acción:

- Activar o llevar al flujo de autorrelleno por estadística.
- Este botón debe presentarse como una opción segura, no como trampa ni como relleno random.

Copy de apoyo para este botón:

```txt
Si quieres irte por la opción segura, puedes usar el relleno por estadística como punto de partida y luego ajustar manualmente tus resultados.
```

---

## Checklist visual de desbloqueo

Dentro del estado bloqueado, agregar un pequeño checklist con progreso del usuario.

Ejemplo:

```txt
Para desbloquear esta sección:

□ Completar todos los partidos
□ Elegir primero de cada grupo
□ Elegir segundo de cada grupo
□ Confirmar predicciones
```

Cuando una condición esté cumplida, marcarla visualmente.

Ejemplo:

```txt
✓ Completar todos los partidos
□ Elegir primero de cada grupo
□ Elegir segundo de cada grupo
□ Confirmar predicciones
```

El checklist debe ser visual, simple y arcade/deportivo, sin saturar de texto.

---

# 2. Estado desbloqueado

Cuando el usuario cumpla las condiciones, la sección debe mostrar el contenido estadístico.

Esta sección debe unir lo que antes era:

- Ver otros
- Estadísticas

No duplicar componentes ni crear dos páginas internas separadas si no es necesario.

---

## Contenido mínimo recomendado al desbloquear

La sección puede organizarse por bloques o tarjetas:

### A. Tus estadísticas

Mostrar resumen personal:

- Cantidad de partidos completados.
- Cantidad de grupos completados.
- Predicciones confirmadas.
- Fecha/hora de confirmación, si existe.
- Perfil o personaje elegido, si aplica.

Título sugerido:

```txt
Tus estadísticas
```

---

### B. Comparación con otros participantes

Mostrar predicciones de otros jugadores solo si el usuario ya desbloqueó esta sección.

Contenido posible:

- Lista de participantes.
- Tabla comparativa.
- Porcentaje de coincidencia con tus predicciones.
- Diferencias principales.
- Participantes que eligieron resultados similares.

Título sugerido:

```txt
Mira cómo jugaron los demás
```

---

### C. Tendencias generales

Mostrar estadísticas agregadas de la polla.

Ejemplos:

- Equipo más elegido como ganador de grupo.
- Resultado más repetido.
- Grupo más parejo.
- Selecciones más confiadas por los participantes.
- Sorpresas más votadas.

Título sugerido:

```txt
Tendencias de la polla
```

---

### D. Ranking o tabla general

Si existe lógica de puntaje, mostrar ranking.

Si todavía no hay puntaje real, dejar el bloque preparado como placeholder elegante.

Copy sugerido para placeholder:

```txt
El ranking se activará cuando comiencen los partidos y se puedan calcular los puntos reales.
```

---

## Reglas de bloqueo importantes

Antes de confirmar sus predicciones, el usuario NO debe poder ver:

- Predicciones de otros participantes.
- Estadísticas agregadas.
- Tendencias generales.
- Ranking.
- Resultados comparativos.

Esto es importante porque la gracia de la polla es que primero el usuario juegue sin copiarse ni dejarse influenciar.

---

## Lógica visual del bloqueo

Si el usuario intenta entrar a la sección bloqueada desde el header:

- No ocultar completamente la sección.
- Mostrarla bloqueada.
- Explicar qué falta.
- Dar acceso directo a `Predicciones`.
- Dar opción de `Rellenar por estadística`.

La sección bloqueada debe funcionar como incentivo.

---

## Estilo visual sugerido

Mantener el lenguaje visual de la página:

- Arcade mundialero.
- Deportivo.
- Energético.
- Oscuro/premium si la página ya va en esa línea.
- Tarjetas con buen contraste.
- Candado o ícono de bloqueo sutil.
- Progreso visual claro.
- Botones grandes y reconocibles.

Evitar una pantalla plana tipo formulario administrativo.

La sección debe sentirse como:

> “Desbloqueaste la parte entretenida del juego.”

No como:

> “No tienes permiso para entrar.”

---

## Posible estructura de componente

Crear o ajustar componentes similares a estos:

```txt
src/components/sections/VerOtrosEstadisticas.astro
src/components/stats/StatsLockedState.astro
src/components/stats/StatsUnlockedState.astro
src/components/stats/UnlockChecklist.astro
src/components/stats/UserStatsPanel.astro
src/components/stats/ParticipantsComparison.astro
src/components/stats/PollaTrends.astro
src/components/stats/RankingPreview.astro
```

Si el proyecto ya tiene otros nombres o estructura distinta, respetar la arquitectura existente y adaptar estos nombres.

---

## Posible estructura de datos

Centralizar el estado de desbloqueo en una función o helper.

Ejemplo:

```txt
src/lib/predictions/validation.js
src/lib/stats/unlockStats.js
```

Ejemplo de helper:

```js
export function getStatsUnlockStatus(userPredictions) {
  const allMatchesCompleted = checkAllGroupMatchesPredicted(userPredictions);
  const allGroupFirstPlacesCompleted = checkAllGroupFirstPlacesSelected(userPredictions);
  const allGroupSecondPlacesCompleted = checkAllGroupSecondPlacesSelected(userPredictions);
  const predictionsConfirmed = Boolean(userPredictions?.confirmedAt || userPredictions?.isConfirmed);

  return {
    unlocked:
      allMatchesCompleted &&
      allGroupFirstPlacesCompleted &&
      allGroupSecondPlacesCompleted &&
      predictionsConfirmed,
    checklist: {
      allMatchesCompleted,
      allGroupFirstPlacesCompleted,
      allGroupSecondPlacesCompleted,
      predictionsConfirmed,
    },
  };
}
```

---

## Integración con navegación existente

Buscar dónde se define el header/top bar.

Actualizar la navegación para eliminar duplicados.

Ejemplo conceptual:

```js
const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "equipos", label: "Equipos" },
  { id: "reglas", label: "Reglas" },
  { id: "jugador", label: "Elección de jugador" },
  { id: "predicciones", label: "Predicciones" },
  { id: "partido-fecha", label: "Partido de la fecha" },
  { id: "ver-otros-estadisticas", label: "Ver otros / Estadísticas" },
  { id: "admin", label: "Admin" },
];
```

Eliminar cualquier referencia antigua a:

```js
{ id: "estadisticas", label: "Estadísticas" }
```

Y también evitar tener al mismo tiempo:

```js
{ id: "ver-otros", label: "Ver otros" }
{ id: "estadisticas", label: "Estadísticas" }
```

---

## Textos finales recomendados para la sección

### Estado bloqueado

Título:

```txt
Completa tu polla para desbloquear las estadísticas
```

Subtítulo:

```txt
Primero juega: completa todos los partidos de la fase de grupos y elige el primero y segundo de cada grupo. Después podrás ver cómo jugaron los demás y comparar tus decisiones.
```

Texto de apoyo:

```txt
¿Quieres una base más segura? Usa el relleno por estadística y luego ajusta manualmente los resultados que quieras cambiar.
```

Botones:

```txt
Ir a predicciones
Rellenar por estadística
```

Checklist:

```txt
Completar partidos de fase de grupos
Elegir primeros de grupo
Elegir segundos de grupo
Confirmar predicciones
```

---

### Estado desbloqueado

Título:

```txt
Ver otros y estadísticas
```

Subtítulo:

```txt
Ya jugaste. Ahora revisa tus decisiones, compáralas con otros participantes y descubre las tendencias de la polla.
```

Bloques:

```txt
Tus estadísticas
Mira cómo jugaron los demás
Tendencias de la polla
Ranking general
```

---

## Responsive

En desktop:

- Puede ser una sección tipo dashboard.
- Cards en grilla.
- Panel principal + panel lateral si calza con el diseño.

En mobile:

- Cards apiladas.
- Checklist compacto.
- Botones grandes.
- Header sin romperse por el texto largo.

Si `Ver otros / Estadísticas` queda demasiado largo en mobile, usar:

```txt
Ver otros
```

Y dejar el título completo dentro de la sección.

---

## Validaciones importantes

Antes de terminar, revisar:

- Que el header no tenga duplicada la sección Estadísticas.
- Que `Ver otros / Estadísticas` aparezca una sola vez.
- Que la sección bloqueada no permita ver datos de otros participantes.
- Que el botón `Ir a predicciones` navegue correctamente.
- Que el botón `Rellenar por estadística` conecte con el flujo existente o quede preparado con TODO claro.
- Que el checklist muestre el progreso real o, si aún no existe data real, quede conectado a una función central.
- Que no se rompa mobile.
- Que no se pierda la estética arcade/mundialera.

---

## Resultado esperado

Después de aplicar este comando, la página debe tener una navegación más limpia y una motivación más clara:

> Primero completas tu polla.  
> Luego desbloqueas Ver otros / Estadísticas.  
> Ahí puedes comparar, revisar tendencias y ver cómo jugaron los demás.

Esta unificación debe hacer que la experiencia sea más lógica, más entretenida y menos redundante.
