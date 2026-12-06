# Detallando Ags — Sitio web para detailing a domicilio

Sitio web del negocio de detailing a domicilio en Aguascalientes
(en desarrollo): autos, motos, casas y oficinas. Diseñado para que
cualquier cliente, de 25 a 80 años, pueda cotizar en 3 toques por
WhatsApp.

## Qué hace

- **Slider antes/después** con barra movible para comparar el resultado.
- **Efecto interactivo**: limpia el cofre con el mouse o el dedo, como
  si fuera un trapo (canvas).
- **Servicios**: autos, motos, casas y oficinas.
- **Cotizador en 3 pasos** que abre WhatsApp con el pedido listo.
- **Diseño grande y legible**, pensado para clientes de todas las edades.
- Paleta negro, blanco y gris, con azul como acento.

## Stack

- React 19 + Vite
- JavaScript y CSS
- Canvas para el efecto de limpieza

## Cómo correrlo

npm install
npm run dev    # http://localhost:5173
npm run build  # genera la versión de producción en dist/

## Estado

En desarrollo. Pendiente: fotos reales (las actuales son ejemplos),
número real de WhatsApp del negocio y precios reales de los paquetes.
De inicio no se ofrece pulido ni cerámico.

## Estructura

- `src/App.jsx` — arma las secciones y el botón fijo "Cotizar ahora"
- `src/components/AntesDespues.jsx` — slider antes/después
- `src/components/Limpiar.jsx` — efecto de limpieza con canvas
- `src/components/Servicios.jsx` — servicios
- `src/components/Cotizador.jsx` — cotizador en 3 pasos
- `src/components/Resenas.jsx` — paquetes y reseñas
