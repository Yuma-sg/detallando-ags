// Paso 4 de la guía — Antes / Después con barra (lo más fácil, hazlo primero).
// Idea: dos fotos del mismo coche, una encima de la otra. La de arriba
// ("antes", con lodo) se recorta con clip-path según `pos` (useState).
// TODO: reemplaza los SVG de ejemplo en /public por dos fotos REALES del
// mismo coche y mismo ángulo: una con lodo y una brillante.
import { useState } from "react";

export default function AntesDespues() {
  const [pos, setPos] = useState(50); // 0–100, empieza a la mitad

  return (
    <section>
      <h2>Antes / Después</h2>
      <p>Arrastra la barra y ve el cambio.</p>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 16, userSelect: "none" }}>
        {/* Foto LIMPIO abajo */}
        <img src="/antes-despues-limpio.svg" alt="Coche limpio y brillante"
             style={{ display: "block", width: "100%" }} draggable={false} />
        {/* Foto CON LODO arriba, recortada desde la derecha */}
        <img src="/antes-despues-sucio.svg" alt="Coche con lodo"
             style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
                      clipPath: `inset(0 ${100 - pos}% 0 0)` }}
             draggable={false} />
        {/* La barra divisora */}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 3, background: "#2451f5" }} />
        <input type="range" min="0" max="100" value={pos}
               onChange={(e) => setPos(Number(e.target.value))}
               aria-label="Comparar antes y después"
               style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "ew-resize" }} />
      </div>
    </section>
  );
}
