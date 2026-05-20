# INSTRUCCIÓN PARA CODEX / CLOUD CODE  
## Reordenar Header / Top Bar y eliminar botón de sonido  
**Proyecto:** Polla Mundialera / Poyaseklan 2026  
**Tipo de cambio:** UI + navegación + limpieza de controles innecesarios  
**Prioridad:** Alta  
**Objetivo:** Ordenar la navegación principal de la página según la lógica real del juego y eliminar el botón de sonido, ya que no se usará audio en esta versión.

---

# 1. Objetivo general

Reordenar las secciones del **header / top bar** para que la experiencia del usuario siga una lógica natural:

1. Primero entiende qué es la página.
2. Luego ve los equipos.
3. Luego lee las reglas.
4. Luego elige jugador.
5. Luego hace sus predicciones.
6. Luego ve el partido destacado.
7. Luego, solo si corresponde, puede ver otros resultados.
8. Luego revisa estadísticas.
9. Finalmente queda el acceso de administración.

Además, se debe **eliminar completamente el botón de sonido** del top bar, porque no existe implementación real de sonido y puede generar ruido visual o confusión, especialmente si los usuarios participan desde el trabajo.

---

# 2. Nuevo orden del Header / Top Bar

El orden final obligatorio debe ser:

```txt
Inicio
Equipos
Reglas
Jugador
Predicciones
Partido de la fecha
Ver otros
Estadísticas
Admin
```

---

# 3. Instrucción específica de navegación

Buscar dónde se define la navegación principal. Puede estar en archivos como:

```txt
src/components/Header.*
src/components/Nav.*
src/components/TopBar.*
src/components/Layout.*
src/data/navigation.*
src/config/nav.*
src/App.*
src/pages/index.*
```

También revisar si existe un arreglo tipo:

```js
const navItems = [...]
```

o similar.

Reordenar ese arreglo o estructura para que quede exactamente así:

```js
const navItems = [
  {
    id: "inicio",
    label: "Inicio",
    section: "inicio"
  },
  {
    id: "equipos",
    label: "Equipos",
    section: "equipos"
  },
  {
    id: "reglas",
    label: "Reglas",
    section: "reglas"
  },
  {
    id: "jugador",
    label: "Jugador",
    section: "jugador"
  },
  {
    id: "predicciones",
    label: "Predicciones",
    section: "predicciones"
  },
  {
    id: "partido-fecha",
    label: "Partido de la fecha",
    section: "partido-fecha"
  },
  {
    id: "ver-otros",
    label: "Ver otros",
    section: "ver-otros",
    locked: true
  },
  {
    id: "estadisticas",
    label: "Estadísticas",
    section: "estadisticas"
  },
  {
    id: "admin",
    label: "Admin",
    section: "admin"
  }
];
```

Adaptar los nombres `id`, `section`, `href`, `route` o `key` según la arquitectura real del proyecto.

No romper la lógica existente si el proyecto usa otro sistema de navegación.

---

# 4. Tratamiento de la sección “Equipos”

La sección **Equipos** debe quedar ubicada inmediatamente después de **Inicio**.

Si la sección ya existe:
- Solo conectarla correctamente al header.
- Mantener su componente actual.
- No modificar su diseño salvo que sea estrictamente necesario para enlazarla.

Si la sección todavía no existe:
- Crear un placeholder mínimo y seguro.
- No diseñar todavía la sección completa.
- Debe quedar lista para ser desarrollada después.

Placeholder sugerido:

```html
<section id="equipos" class="section section-equipos">
  <div class="section-inner">
    <h2>Equipos</h2>
    <p>Próximamente: las 48 selecciones del Mundial 2026.</p>
  </div>
</section>
```

Si el proyecto usa componentes:

```jsx
function EquiposSection() {
  return (
    <section id="equipos" className="section section-equipos">
      <div className="section-inner">
        <h2>Equipos</h2>
        <p>Próximamente: las 48 selecciones del Mundial 2026.</p>
      </div>
    </section>
  );
}
```

---

# 5. Reglas antes de jugar

La sección **Reglas** debe quedar antes de **Jugador**.

Motivo:
- El usuario debe entender cómo funciona la polla antes de elegir jugador y antes de comenzar a predecir.
- Esto mejora el flujo lógico de entrada.
- Evita que el usuario se meta directo a jugar sin entender puntajes, bloqueo, confirmación o dinámica general.

No cambiar aún el contenido de reglas salvo que sea necesario por navegación.

---

# 6. “Ver otros” debe mantenerse bloqueado

La sección **Ver otros** debe mantenerse después de **Partido de la fecha** y antes de **Estadísticas**.

Regla funcional:

```txt
Ver otros solo debe desbloquearse cuando el jugador haya confirmado sus predicciones.
```

Si actualmente existe una lógica de bloqueo, conservarla.

Si no existe, dejar al menos preparada una condición clara:

```js
const puedeVerOtros = Boolean(userPredictionsConfirmed);
```

Comportamiento esperado:

```js
if (!puedeVerOtros) {
  // Mostrar estado bloqueado
  // No permitir acceso real a resultados de otros jugadores
}
```

UI sugerida para estado bloqueado:

```txt
Ver otros
Bloqueado hasta confirmar tus predicciones
```

No implementar todavía una solución compleja si el sistema de confirmación todavía no está cerrado.  
Pero no dejar la sección libre si no corresponde.

---

# 7. Estadísticas queda tal cual

La sección **Estadísticas** debe quedar después de **Ver otros**.

Importante:
- No rediseñar todavía esta sección.
- No reordenar su contenido interno.
- No modificar su lógica.
- Solo ajustar su posición en la navegación.

El usuario definirá después cómo se va a arreglar esta sección.

---

# 8. Admin al final

La sección **Admin** debe quedar como último ítem del header.

Motivo:
- Es una herramienta de gestión, no parte del flujo principal del jugador.
- No debe competir visualmente con las secciones de juego.

Si el botón Admin tiene estilo distinto o acceso restringido, mantener esa condición.

---

# 9. Eliminar botón de sonido

Actualmente en el top bar aparece un botón de sonido/audio.

Se debe eliminar completamente porque:
- No existe una implementación real de sonido.
- No se va a usar audio en esta versión.
- Puede confundir al usuario.
- Puede ser incómodo para usuarios que participen desde el trabajo.
- Agrega ruido visual innecesario al header.

## 9.1. Eliminar del JSX / HTML / Astro

Buscar elementos como:

```txt
SoundButton
AudioButton
MuteButton
VolumeButton
MusicToggle
sound-toggle
audio-toggle
volume-toggle
```

o íconos como:

```txt
Volume
Volume2
VolumeX
Music
Speaker
Sound
```

Eliminar el botón del header/top bar.

Ejemplos de código a eliminar:

```jsx
<button className="sound-toggle">
  <Volume2 />
</button>
```

```astro
<button class="audio-button">
  <Icon name="volume" />
</button>
```

---

## 9.2. Eliminar imports innecesarios

Si se elimina el botón, también eliminar imports asociados.

Ejemplos:

```js
import { Volume2, VolumeX } from "lucide-react";
```

```js
import SoundButton from "./SoundButton";
```

```js
import AudioToggle from "./AudioToggle";
```

---

## 9.3. Eliminar estados y lógica de audio

Eliminar estados si quedan sin uso:

```js
const [soundEnabled, setSoundEnabled] = useState(false);
const [isMuted, setIsMuted] = useState(true);
const toggleSound = () => {};
```

Eliminar listeners, efectos o funciones relacionadas:

```js
useEffect(() => {
  // audio logic
}, []);
```

```js
function handleToggleAudio() {}
function playClickSound() {}
function stopBackgroundMusic() {}
```

---

## 9.4. Eliminar CSS innecesario

Buscar y eliminar estilos asociados al botón:

```css
.sound-toggle {}
.audio-toggle {}
.volume-button {}
.music-button {}
.header-sound {}
.topbar-audio {}
```

Si esos estilos están mezclados con estilos generales del header, limpiar solo lo relacionado al botón de sonido.

No romper la distribución del header al eliminarlo.

---

# 10. Responsive / menú móvil

El nuevo orden debe aplicarse también al menú móvil.

Verificar que el orden sea el mismo:

```txt
Inicio
Equipos
Reglas
Jugador
Predicciones
Partido de la fecha
Ver otros
Estadísticas
Admin
```

Eliminar también el botón de sonido del menú móvil si aparece duplicado ahí.

No debe quedar ningún ícono de volumen/audio ni en desktop ni en mobile.

---

# 11. Estado activo de navegación

Verificar que el estado activo del header siga funcionando después del reordenamiento.

Debe marcar correctamente la sección activa en:

- Inicio
- Equipos
- Reglas
- Jugador
- Predicciones
- Partido de la fecha
- Ver otros
- Estadísticas
- Admin

Si se usa scrollspy, revisar que los `id` de las secciones coincidan con los enlaces del header.

Si se usa navegación por pestañas o estado interno, revisar que los `keys` coincidan con las secciones reales.

---

# 12. No romper la estructura actual de la página

Este cambio NO debe convertirse en un rediseño completo.

No hacer:
- No cambiar el diseño de Inicio.
- No cambiar todavía Estadísticas.
- No rediseñar Predicciones.
- No modificar la lógica de jugador salvo que sea necesario para navegación.
- No agregar sonido alternativo.
- No dejar comentarios muertos relacionados al sonido.
- No crear una nueva arquitectura si la actual ya funciona.

Sí hacer:
- Reordenar navegación.
- Agregar/conectar Equipos.
- Mantener Reglas antes de jugar.
- Mantener Ver otros bloqueado.
- Eliminar sonido.
- Limpiar imports, estados, componentes y CSS que queden obsoletos.

---

# 13. Criterios de aceptación

El cambio se considera correcto cuando:

- [ ] El header muestra este orden exacto:
  - Inicio
  - Equipos
  - Reglas
  - Jugador
  - Predicciones
  - Partido de la fecha
  - Ver otros
  - Estadísticas
  - Admin

- [ ] El menú móvil muestra el mismo orden.

- [ ] La sección Equipos aparece inmediatamente después de Inicio.

- [ ] Reglas aparece antes de Jugador.

- [ ] Predicciones aparece después de Jugador.

- [ ] Partido de la fecha aparece después de Predicciones.

- [ ] Ver otros aparece después de Partido de la fecha.

- [ ] Ver otros sigue bloqueado si el usuario no ha confirmado sus predicciones.

- [ ] Estadísticas queda después de Ver otros y sin rediseño interno.

- [ ] Admin queda al final.

- [ ] El botón de sonido desaparece completamente del header.

- [ ] El botón de sonido desaparece completamente del menú móvil.

- [ ] No quedan imports sin uso relacionados con sonido/audio.

- [ ] No quedan estados, funciones o componentes muertos relacionados con sonido/audio.

- [ ] No quedan errores en consola.

- [ ] No se rompe la navegación entre secciones.

- [ ] No se rompe la vista mobile.

---

# 14. Prueba manual recomendada

Después de implementar:

1. Abrir la página en desktop.
2. Revisar visualmente el orden del header.
3. Confirmar que no aparece ningún botón de sonido.
4. Hacer click en cada ítem del header.
5. Confirmar que cada botón abre o lleva a su sección correcta.
6. Probar en mobile.
7. Abrir menú hamburguesa.
8. Confirmar el mismo orden.
9. Confirmar que no aparece botón de sonido en mobile.
10. Probar el estado bloqueado de “Ver otros”.
11. Confirmar que “Estadísticas” sigue funcionando igual que antes.
12. Confirmar que “Admin” queda al final.

---

# 15. Resultado esperado

El top bar debe quedar más limpio, lógico y enfocado en el flujo real del juego.

La navegación final debe sentirse así:

```txt
Inicio → Equipos → Reglas → Jugador → Predicciones → Partido de la fecha → Ver otros → Estadísticas → Admin
```

Y el header ya no debe mostrar controles de sonido, porque en esta versión la página no usará audio.
