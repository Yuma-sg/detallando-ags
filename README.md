# Detallando Ags — proyecto React + Vite (tuyo, para practicar)

Nombre temporal: **Detallando Ags**. No es el sitio de Casa Holder: es para tu
proyecto de detailing a domicilio en Aguascalientes. Guía completa paso a paso
en `../Detallando_Ags_Sitio_Interactivo_Guia_React_2026-12-04.md`.

## Para correrlo (en tu compu, en VS Code)

```bash
node -v        # si sale v20 o mayor, ya tienes Node; si no, instala Node.js LTS
npm install    # solo la primera vez
npm run dev    # abre el link, normalmente http://localhost:5173
```

Deja la terminal corriendo: cada vez que guardes un archivo, la página se
actualiza sola.

## Qué hay en cada archivo (un componente = una sección)

| Archivo | Qué hace | Concepto React que practicas |
|---|---|---|
| `src/App.jsx` | Arma las secciones en orden + botón fijo "Cotizar ahora" | Props, estado compartido |
| `src/components/AntesDespues.jsx` | Barra antes/después (Paso 4) | `useState`, `onChange` |
| `src/components/Limpiar.jsx` | Limpia el cofre con el mouse/dedo, como trapo (Paso 5) | `useRef`, `useEffect`, canvas |
| `src/components/Servicios.jsx` | Autos, motos, casas, oficinas (Paso 6) | Props, listas con `map` |
| `src/components/Cotizador.jsx` | Cotización en 3 toques → WhatsApp (Paso 7) | `useState`, eventos |
| `src/components/Resenas.jsx` | Paquetes y reseñas (Paso 8) | — |
| `src/index.css` | Paleta negro/blanco/gris + azul `#2451F5`, letra 18px, botones grandes | — |

## Lo que falta por poner tú (no inventado)

1. **Fotos reales** en `public/`: dos del mismo coche y mismo ángulo (con lodo
   vs. brillante) y dos del cofre. Los SVG actuales solo dicen "EJEMPLO".
2. **Tu número real de WhatsApp del negocio** en
   `src/components/Cotizador.jsx` (`WHATSAPP_NUMBER`, con código de país,
   ej. `5214491234567`). Sin él, el botón avisa en vez de abrir WhatsApp.
3. **Precios reales** de los paquetes en `Resenas.jsx`, o deja "Cotizar".
4. **Reseñas reales** con nombre y permiso.

## Lo que ya decidiste (no cambiar sin que lo digas)

- No se ofrece pulido ni cerámico de inicio: el efecto es **limpiar con
  trapo**, no pulir.
- Cliente de 25 a 80 años: botones y letra grandes, cotización en 3 toques.
- Colores negro, blanco y gris, azul como acento. Referencia de estilo:
  Ceramic Pro (interfaz limpia, solo referencia).
- Frase honesta para entrevistas: *"Estoy construyendo el sitio de mi negocio
  de detailing a domicilio en React + Vite: componentes, estado, eventos y
  canvas. React es mi habilidad de apoyo al diseño, no mi rol principal."*
