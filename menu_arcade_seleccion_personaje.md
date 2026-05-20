# IMPLEMENTACIÓN — MENÚ ARCADE DE SELECCIÓN DE PERSONAJE

## 1. Objetivo general

Transformar la sección de selección de personaje en una experiencia más arcade, inspirada en pantallas clásicas de selección de personajes tipo fighting game.

La interfaz NO debe ser una grilla grande que ocupe toda la pantalla.

La intención es:

- A la derecha: una grilla compacta de personajes.
- A la izquierda: el personaje seleccionado en grande.
- Abajo o junto al personaje seleccionado: botón de confirmación.
- Al seleccionar un personaje, este debe destacarse visualmente y aparecer ampliado en el panel izquierdo.
- La experiencia debe sentirse más lúdica, arcade, energética y visual.

---

## 2. Referencia visual

Usar como referencia conceptual pantallas tipo:

- Marvel vs Capcom.
- Street Fighter.
- Menú arcade de selección de héroes/personajes.

Características importantes de la referencia:

- Grilla compacta de retratos.
- Personaje elegido aparece grande al costado.
- Marco visual fuerte.
- Sensación de videojuego.
- Estados claros: disponible, hover, seleccionado, confirmado.
- Botón de confirmación después de elegir.

---

## 3. Nueva estructura visual de la sección

La sección debe dividirse en dos columnas principales.

### Layout Desktop

```txt
┌──────────────────────────────────────────────┐
│              SELECT YOUR PLAYER              │
├───────────────────────┬──────────────────────┤
│                       │                      │
│   PERSONAJE GRANDE    │   GRILLA COMPACTA    │
│   SELECCIONADO        │   DE PERSONAJES      │
│                       │                      │
│   Nombre              │   [ ][ ][ ][ ]        │
│   Equipo / dato       │   [ ][ ][ ][ ]        │
│   Botón confirmar     │   [ ][ ][ ][ ]        │
│                       │                      │
└───────────────────────┴──────────────────────┘
```

Distribución aproximada:

- Panel izquierdo: 50% del ancho.
- Panel derecho: 50% del ancho.
- La grilla debe ocupar visualmente el centro del panel derecho, no llenar todo el espacio.
- El personaje seleccionado debe tener mayor protagonismo que la grilla.

---

## 4. Panel izquierdo — Personaje seleccionado

Crear un panel visual grande para mostrar el personaje actualmente seleccionado.

### Debe incluir:

- Imagen grande del personaje.
- Nombre del jugador/personaje.
- Equipo o selección.
- Información secundaria breve.
- Botón de confirmación.

### Estado inicial

Antes de seleccionar un personaje, mostrar un estado vacío atractivo:

```txt
Selecciona tu jugador
Elige un personaje desde la grilla para continuar.
```

Puede incluir una silueta, signo de interrogación o placeholder visual.

### Estado seleccionado

Cuando el usuario haga clic en un personaje:

- La imagen aparece en grande.
- El nombre se muestra de forma destacada.
- Se habilita el botón “Confirmar selección”.
- El personaje seleccionado queda marcado en la grilla.

---

## 5. Panel derecho — Grilla compacta de personajes

La grilla debe ser pequeña, compacta y tipo arcade.

### Reglas de diseño

- No debe ocupar todo el ancho de la pantalla.
- Debe estar contenida en un bloque visual claro.
- Cada personaje debe mostrarse como una tarjeta cuadrada o rectangular.
- La imagen debe ser el elemento principal.
- El nombre puede aparecer en tooltip, overlay o al hover, pero no debe saturar la grilla.
- El personaje seleccionado debe tener borde, brillo o escala especial.

### Ejemplo de grilla

```txt
┌────┬────┬────┬────┐
│ P1 │ P2 │ P3 │ P4 │
├────┼────┼────┼────┤
│ P5 │ P6 │ P7 │ P8 │
├────┼────┼────┼────┤
│ P9 │ P10│ P11│ P12│
└────┴────┴────┴────┘
```

La cantidad de columnas puede adaptarse según pantalla:

- Desktop: 4 o 5 columnas.
- Tablet: 4 columnas.
- Mobile: grilla horizontal o 3 columnas.

---

## 6. Interacciones necesarias

### Hover sobre personaje

Cuando el usuario pase el mouse sobre un personaje:

- Aumentar levemente escala.
- Mostrar borde luminoso.
- Mostrar nombre breve.
- Cambiar cursor a pointer.
- Puede sonar visualmente “arcade”, pero sin audio obligatorio.

Ejemplo CSS esperado:

```css
.character-card:hover {
  transform: scale(1.06);
  border-color: var(--accent-color);
  box-shadow: 0 0 18px rgba(255, 255, 255, 0.35);
}
```

### Click sobre personaje

Al hacer click:

- Guardar el personaje como `selectedCharacter`.
- Actualizar el panel izquierdo.
- Marcar el personaje en la grilla.
- Habilitar botón de confirmación.

### Confirmar selección

Al hacer click en “Confirmar selección”:

- Guardar el personaje confirmado como `confirmedCharacter`.
- Bloquear visualmente la selección o mostrar estado confirmado.
- Mostrar feedback claro:

```txt
Jugador confirmado
Ya puedes continuar.
```

Opcionalmente:

- Cambiar el botón a “Selección confirmada”.
- Desactivar cambios posteriores si esa es la lógica de la página.
- O permitir “Cambiar personaje” si se quiere mantener flexible.

---

## 7. Estados visuales

Cada personaje debe tener estados claros:

### Estado normal

- Imagen visible.
- Borde neutro.
- Sin brillo excesivo.

### Estado hover

- Escala leve.
- Borde destacado.
- Glow suave.

### Estado seleccionado

- Borde fuerte.
- Fondo destacado.
- Puede tener una etiqueta pequeña:

```txt
SELECTED
```

### Estado confirmado

- Borde definitivo.
- Check visual.
- Puede mostrar:

```txt
CONFIRMADO
```

---

## 8. Estructura de datos sugerida

Usar un array de personajes con esta estructura:

```js
const characters = [
  {
    id: "jugador-01",
    name: "Nombre Jugador",
    team: "Selección / Equipo",
    image: "/images/personajes/jugador-01.png",
    shortDescription: "Delantero rápido, ideal para apuestas ofensivas.",
    role: "Ataque",
    stats: {
      ataque: 85,
      defensa: 60,
      ritmo: 90
    }
  }
];
```

Campos mínimos obligatorios:

```txt
id
name
team
image
shortDescription
```

Campos opcionales:

```txt
role
stats
color
rarity
group
```

---

## 9. Componente sugerido

Crear o modificar un componente llamado:

```txt
CharacterSelectArcade
```

Ubicación sugerida:

```txt
src/components/players/CharacterSelectArcade.astro
```

o si el proyecto usa React dentro de Astro:

```txt
src/components/players/CharacterSelectArcade.jsx
```

---

## 10. Estructura HTML sugerida

```html
<section class="arcade-character-select">
  <div class="arcade-header">
    <p class="arcade-kicker">Polla Mundialera 2026</p>
    <h2>Selecciona tu personaje</h2>
    <p>Elige tu jugador avatar para participar.</p>
  </div>

  <div class="arcade-select-layout">
    <aside class="selected-character-panel">
      <!-- Estado vacío o personaje seleccionado -->
    </aside>

    <div class="character-grid-panel">
      <div class="character-grid">
        <!-- Cards de personajes -->
      </div>
    </div>
  </div>
</section>
```

---

## 11. CSS base sugerido

```css
.arcade-character-select {
  width: 100%;
  min-height: 100vh;
  padding: clamp(2rem, 5vw, 5rem);
  background:
    radial-gradient(circle at top left, rgba(255,255,255,0.12), transparent 30%),
    linear-gradient(135deg, #08111f 0%, #111827 45%, #020617 100%);
  color: white;
  overflow: hidden;
}

.arcade-header {
  text-align: center;
  margin-bottom: 2rem;
}

.arcade-kicker {
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.75rem;
  opacity: 0.75;
}

.arcade-header h2 {
  font-size: clamp(2rem, 5vw, 4rem);
  text-transform: uppercase;
  margin: 0;
}

.arcade-select-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
}

.selected-character-panel {
  min-height: 520px;
  border: 2px solid rgba(255,255,255,0.18);
  border-radius: 28px;
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(16px);
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.selected-character-image {
  width: 100%;
  max-height: 420px;
  object-fit: contain;
  filter: drop-shadow(0 30px 40px rgba(0,0,0,0.45));
}

.selected-character-name {
  font-size: clamp(2rem, 4vw, 4rem);
  text-transform: uppercase;
  margin: 1rem 0 0.25rem;
}

.selected-character-team {
  font-size: 1rem;
  opacity: 0.75;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.character-grid-panel {
  display: flex;
  justify-content: center;
  align-items: center;
}

.character-grid {
  width: min(100%, 520px);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  padding: 1rem;
  border: 2px solid rgba(255,255,255,0.18);
  border-radius: 24px;
  background: rgba(0,0,0,0.28);
}

.character-card {
  aspect-ratio: 1 / 1;
  border: 2px solid rgba(255,255,255,0.18);
  border-radius: 14px;
  overflow: hidden;
  background: #111827;
  cursor: pointer;
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease,
    opacity 180ms ease;
  position: relative;
}

.character-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.character-card:hover {
  transform: scale(1.06);
  border-color: #facc15;
  box-shadow: 0 0 22px rgba(250, 204, 21, 0.45);
  z-index: 2;
}

.character-card.is-selected {
  border-color: #22d3ee;
  box-shadow: 0 0 26px rgba(34, 211, 238, 0.65);
}

.character-card.is-confirmed {
  border-color: #22c55e;
  box-shadow: 0 0 26px rgba(34, 197, 94, 0.65);
}

.confirm-character-button {
  margin-top: 1.5rem;
  width: 100%;
  border: none;
  border-radius: 999px;
  padding: 1rem 1.5rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: linear-gradient(90deg, #facc15, #fb7185);
  color: #111827;
  cursor: pointer;
  transition: transform 180ms ease, filter 180ms ease;
}

.confirm-character-button:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.confirm-character-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}
```

---

## 12. Responsive

### Tablet

```css
@media (max-width: 900px) {
  .arcade-select-layout {
    grid-template-columns: 1fr;
  }

  .selected-character-panel {
    min-height: auto;
  }

  .character-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Mobile

```css
@media (max-width: 560px) {
  .arcade-character-select {
    padding: 1.25rem;
  }

  .character-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }

  .selected-character-name {
    font-size: 2rem;
  }

  .selected-character-image {
    max-height: 280px;
  }
}
```

---

## 13. Animaciones sugeridas

### Al seleccionar personaje

El personaje grande debe entrar con animación:

- Fade in.
- Escala desde 0.92 a 1.
- Desplazamiento lateral suave desde la izquierda.

Ejemplo:

```css
.selected-character-content {
  animation: characterReveal 360ms ease both;
}

@keyframes characterReveal {
  from {
    opacity: 0;
    transform: translateX(-24px) scale(0.96);
  }

  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}
```

### Al confirmar

Agregar feedback tipo arcade:

```css
.confirmed-flash {
  animation: confirmedFlash 420ms ease both;
}

@keyframes confirmedFlash {
  0% {
    box-shadow: 0 0 0 rgba(34, 197, 94, 0);
  }

  50% {
    box-shadow: 0 0 48px rgba(34, 197, 94, 0.85);
  }

  100% {
    box-shadow: 0 0 18px rgba(34, 197, 94, 0.45);
  }
}
```

---

## 14. Lógica funcional esperada

La lógica mínima debe permitir:

```js
let selectedCharacter = null;
let confirmedCharacter = null;

function selectCharacter(character) {
  selectedCharacter = character;
}

function confirmCharacter() {
  if (!selectedCharacter) return;
  confirmedCharacter = selectedCharacter;
}
```

Reglas:

- No se puede confirmar si no hay personaje seleccionado.
- Al seleccionar otro personaje antes de confirmar, se actualiza el panel izquierdo.
- Después de confirmar, mostrar estado confirmado.
- Definir si se permite cambiar personaje después de confirmar. Por ahora dejarlo permitido, pero visualmente indicar cuál fue confirmado.

---

## 15. Texto sugerido para la interfaz

### Título

```txt
Selecciona tu jugador
```

### Bajada

```txt
Elige tu personaje para entrar a la Polla Mundialera 2026.
```

### Estado vacío

```txt
Escoge un jugador desde la grilla.
```

### Botón sin selección

```txt
Elige un jugador
```

### Botón con selección

```txt
Confirmar selección
```

### Botón confirmado

```txt
Selección confirmada
```

---

## 16. Integración con datos actuales

La sección debe tomar los personajes desde el JSON o archivo de datos existente.

No hardcodear cada personaje manualmente dentro del HTML.

Crear una estructura reutilizable:

```txt
src/data/characters.json
```

o reutilizar el archivo actual de jugadores si ya existe.

Cada personaje debe tener como mínimo:

```json
{
  "id": "id-unico",
  "name": "Nombre",
  "team": "Equipo",
  "image": "/ruta/imagen.png",
  "shortDescription": "Texto breve"
}
```

---

## 17. Criterios de aceptación

La implementación se considera correcta si cumple lo siguiente:

- La grilla de personajes NO ocupa toda la pantalla.
- La grilla está ubicada principalmente a la derecha.
- El personaje seleccionado aparece grande a la izquierda.
- Existe botón de confirmación.
- El botón está deshabilitado si no hay selección.
- El personaje seleccionado queda visualmente marcado.
- El personaje confirmado queda visualmente marcado.
- El diseño tiene estética arcade/videojuego.
- La sección funciona en desktop, tablet y mobile.
- Las imágenes mantienen buena proporción y no se deforman.
- El código queda modular y reutilizable.

---

## 18. Prioridad de implementación

Orden recomendado para Codex:

1. Crear componente `CharacterSelectArcade`.
2. Conectar componente con data real de personajes.
3. Armar layout de dos columnas.
4. Crear panel izquierdo de personaje seleccionado.
5. Crear grilla compacta derecha.
6. Agregar estados `hover`, `selected` y `confirmed`.
7. Agregar botón de confirmación.
8. Agregar responsive.
9. Agregar animaciones simples.
10. Revisar visualmente que se parezca más a menú arcade y no a galería tradicional.

---

## 19. Nota de dirección de arte

No convertir esta sección en una galería limpia tipo portfolio.

Debe sentirse como una pantalla de selección arcade:

- Más energía.
- Más contraste.
- Más jerarquía visual.
- Más sensación de juego.
- Menos grilla plana.
- Más protagonismo del personaje elegido.

La clave visual es que el usuario sienta:

```txt
Estoy eligiendo mi avatar/personaje para entrar a competir.
```
