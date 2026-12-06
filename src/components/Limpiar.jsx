// Paso 5 de la guía — "Límpialo tú mismo" (efecto trapo, NO pulido).
// La foto limpia está abajo. Encima hay un <canvas> con la foto sucia.
// Al pasar el mouse o el dedo, el canvas borra un círculo (destination-out)
// y se va revelando lo limpio. Lo borrado se queda borrado.
// Concepto nuevo aquí: useRef guarda el canvas sin que React lo repinte.
import { useEffect, useRef } from "react";

export default function Limpiar() {
  const canvasRef = useRef(null);

  const dibujarSucio = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = "/cofre-sucio.svg";
    img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };
  useEffect(dibujarSucio, []);

  const limpiar = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out"; // borra en vez de pintar
    ctx.beginPath();
    ctx.arc(x, y, 55, 0, Math.PI * 2); // 55 = tamaño del "trapo"
    ctx.fill();
  };

  return (
    <section>
      <h2>Límpialo tú mismo</h2>
      <p>Pasa el mouse (o el dedo) como si fuera un trapo.</p>
      <div style={{ position: "relative", borderRadius: 16, overflow: "hidden" }}>
        <img src="/cofre-limpio.svg" alt="Cofre limpio"
             style={{ display: "block", width: "100%" }} draggable={false} />
        <canvas ref={canvasRef} width={900} height={560}
                onPointerMove={(e) => e.buttons === 1 && limpiar(e)}
                onPointerDown={limpiar}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", touchAction: "none" }} />
      </div>
      <button onClick={dibujarSucio} style={{ marginTop: 12 }}>
        Volver a ensuciar
      </button>
      <p className="nota">Pulido y cerámico aún no se ofrecen: esto es limpieza, que es lo que sí se hace de inicio.</p>
    </section>
  );
}
