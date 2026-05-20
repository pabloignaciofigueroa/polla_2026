# AJUSTE SECCIÓN EQUIPOS — AGRUPACIÓN, MINIATURAS Y SIDEBAR

## Contexto

La sección **Equipos** de la página de la Polla Mundialera 2026 ya tiene un álbum con las selecciones y sus imágenes.  
El objetivo de este ajuste es limpiar la experiencia visual y funcional para que sea más simple, más reconocible y menos sobrecargada.

La sección debe mostrar las selecciones agrupadas **solamente por grupos de juego**, mejorar el encuadre de las miniaturas para que se vean las caras, y corregir el comportamiento del sidebar al seleccionar una selección.

---

## Objetivo general

Modificar la sección **Equipos** para que:

1. Las selecciones se agrupen únicamente por **grupo mundialista**.
2. Se eliminen filtros o categorías que no aportan a esta etapa.
3. Las miniaturas prioricen el rostro de los jugadores/personajes.
4. Al seleccionar una selección, el sidebar muestre solamente la información de esa selección.
5. No exista un sidebar con scroll de todas las selecciones.

---

## 1. Agrupación de selecciones por grupo

### Requerimiento

En la sección **Equipos**, las selecciones deben mostrarse agrupadas solamente por el grupo en el que juegan.

Ejemplo de estructura visual esperada:

- Grupo A
- Grupo B
- Grupo C
- Grupo D
- Grupo E
- Grupo F
- Grupo G
- Grupo H
- Grupo I
- Grupo J
- Grupo K
- Grupo L

Cada grupo debe contener únicamente las selecciones correspondientes.

---

### Eliminar / desactivar

Eliminar de la interfaz de Equipos cualquier agrupación, filtro o pestaña relacionada con:

- Confederación
- Categoría
- Todas
- Ganadoras de repechaje
- Buscar / buscador
- Filtros complejos
- Cualquier clasificación secundaria que no sea el grupo de juego

---

### Criterio visual

El nombre del grupo debe aparecer de manera **sutil**, no como un título gigante.

Sugerencia visual:

- Texto pequeño o mediano.
- Buen espaciado superior.
- Peso tipográfico moderado.
- Puede funcionar como una etiqueta elegante o un separador visual.
- No debe competir con las imágenes de las selecciones.

Ejemplo conceptual:

```txt
GRUPO A
[México] [Sudáfrica] [Corea del Sur] [República Checa]

GRUPO B
[Canadá] [Bosnia] [Catar] [Suiza]
```

---

## 2. Encuadre de miniaturas: centrar hacia arriba

### Problema actual

Las imágenes de cada selección están muy buenas, pero las miniaturas actuales están centradas en el medio de la imagen.

Eso hace que se vean demasiado los cuerpos y no se reconozcan bien las caras.

---

### Requerimiento

Modificar el encuadre de las miniaturas para que la imagen se centre hacia la parte superior.

La intención es que en cada card o miniatura se vea principalmente:

- Cara
- Cabeza
- Parte superior del torso
- Rasgos reconocibles del personaje/jugador

---

### Ajuste técnico sugerido

Revisar el CSS de las imágenes dentro de las cards de selección.

Buscar reglas similares a:

```css
object-fit: cover;
object-position: center center;
```

Y cambiar a algo cercano a:

```css
object-fit: cover;
object-position: center top;
```

O, si queda demasiado arriba:

```css
object-fit: cover;
object-position: center 20%;
```

También se puede probar:

```css
object-position: center 25%;
```

La idea no es deformar la imagen, sino desplazar el recorte visible hacia arriba.

---

### Criterio de aceptación

Una miniatura está correcta si:

- La cara se reconoce claramente.
- No queda cortada la cabeza.
- No se muestra demasiado cuerpo.
- Todas las selecciones mantienen una proporción visual similar.
- El álbum se ve más tipo colección/personaje, no como foto de cuerpo completo.

---

## 3. Sidebar de selección individual

### Problema actual

Cuando se hace clic en una selección, aparece un sidebar a la derecha, pero ese sidebar muestra o permite recorrer muchas selecciones.

Eso genera ruido y vuelve la interacción menos clara.

---

### Requerimiento

El sidebar debe mostrar **solamente la selección actualmente seleccionada**.

Ejemplo:

Si el usuario selecciona Turquía:

- El sidebar debe mostrar solamente Turquía.
- Su imagen.
- Su nombre.
- Su grupo.
- Su información principal, secundaria y terciaria si existe.
- Cualquier dato especial asociado a Turquía.

No debe aparecer una lista completa de selecciones dentro del sidebar.

---

### Comportamiento esperado

Al hacer clic en una card de selección:

1. Se guarda esa selección como `selectedTeam` o estado equivalente.
2. El sidebar se abre o se actualiza.
3. El sidebar renderiza exclusivamente los datos de esa selección.
4. Si se selecciona otra selección, el contenido del sidebar cambia a esa nueva selección.
5. No debe existir scroll interno con todas las selecciones.
6. El scroll del sidebar, si existe, debe ser solamente para el contenido de la selección seleccionada, no para recorrer equipos.

---

### Ejemplo conceptual de lógica

```js
const selectedTeam = teams.find(team => team.id === selectedTeamId);
```

Render esperado:

```jsx
{selectedTeam && (
  <TeamSidebar team={selectedTeam} />
)}
```

Evitar renderizar algo como:

```jsx
teams.map(team => (
  <SidebarTeamCard team={team} />
))
```

dentro del sidebar.

---

## 4. Contenido del sidebar

El sidebar individual puede contener, según la información disponible:

- Nombre de la selección
- Grupo
- Imagen principal
- Título o frase principal
- Información secundaria
- Información terciaria
- Jugadores destacados
- Breve descripción emocional o futbolera
- Estado especial si aplica

Pero todo debe corresponder solamente a la selección seleccionada.

---

## 5. Limpieza visual general

La sección Equipos debe sentirse como un álbum ordenado y fácil de explorar.

Evitar:

- Demasiadas pestañas.
- Filtros innecesarios.
- Buscadores.
- Sidebar con scroll masivo.
- Categorías redundantes.
- Textos largos en la vista general.

Priorizar:

- Lectura rápida.
- Grupos claros.
- Miniaturas reconocibles.
- Selección individual potente.
- Experiencia tipo álbum mundialero/arcade/de colección.

---

## 6. Responsividad

### Desktop

- Álbum agrupado por grupos.
- Al seleccionar una selección, aparece sidebar a la derecha.
- El sidebar muestra solamente la selección seleccionada.

### Mobile

- Los grupos deben seguir siendo claros.
- Al seleccionar una selección, el detalle puede abrirse como:
  - panel inferior,
  - modal,
  - vista expandida,
  - o bloque debajo de la selección.

Pero debe mantenerse la misma regla:

> Solo se muestra la selección seleccionada, nunca todas las selecciones dentro del sidebar o panel de detalle.

---

## 7. Checklist de implementación

- [ ] Eliminar filtro de Confederación.
- [ ] Eliminar filtro de Categoría.
- [ ] Eliminar opción Todas.
- [ ] Eliminar categoría Ganadoras de repechaje.
- [ ] Eliminar buscador de la sección Equipos.
- [ ] Agrupar las selecciones solamente por grupo.
- [ ] Mostrar nombre de grupo de forma sutil.
- [ ] Ajustar miniaturas con `object-position: center top` o similar.
- [ ] Verificar que las caras se vean correctamente.
- [ ] Corregir sidebar para que use solo `selectedTeam`.
- [ ] Eliminar cualquier `.map()` de todas las selecciones dentro del sidebar.
- [ ] Sidebar debe cambiar dinámicamente al seleccionar otra selección.
- [ ] Probar selección de varias selecciones, por ejemplo Turquía, Brasil, México, Canadá.
- [ ] Probar comportamiento en desktop.
- [ ] Probar comportamiento en mobile.

---

## 8. Resultado esperado

La sección Equipos debe quedar más limpia, más simple y más útil.

El usuario entra, ve las selecciones agrupadas por su grupo real de juego, reconoce rápidamente las caras en las miniaturas y, cuando selecciona una selección, obtiene un detalle claro y exclusivo de esa selección.

No debe sentirse como una base de datos filtrable, sino como un álbum mundialero bien ordenado, visual y entretenido.

---

## Instrucción final para Codex / Claude Code

Aplicar estos cambios directamente en la sección **Equipos**, revisando los componentes, CSS, estado de selección y estructura de renderizado.

No modificar otras secciones salvo que sea estrictamente necesario para mantener navegación, estilos compartidos o compatibilidad visual.

Priorizar una solución limpia, mantenible y fácil de ajustar después.
