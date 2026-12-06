// Detallando Ags — App.jsx
// Orden de las secciones (decidido 4 dic 2026):
// Hero → Antes/Después → Límpialo tú mismo → Servicios → Cotizador → Reseñas.
// Un componente = una sección visible. Si algo se rompe, sabes en qué archivo buscar.
import { useState } from "react";
import AntesDespues from "./components/AntesDespues.jsx";
import Limpiar from "./components/Limpiar.jsx";
import Servicios from "./components/Servicios.jsx";
import Cotizador from "./components/Cotizador.jsx";
import Resenas from "./components/Resenas.jsx";

export default function App() {
  // El servicio elegido en Servicios se pasa al Cotizador (props).
  const [servicio, setServicio] = useState("");

  const irACotizar = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section>
        <h1>
          Detallando <span className="azul">Ags</span>
        </h1>
        <p>
          Limpieza y detallado a domicilio en Aguascalientes: autos, motos,
          casas y oficinas. Sin vueltas: cotiza en 3 toques por WhatsApp.
        </p>
        <button onClick={irACotizar}>Cotizar ahora</button>
      </section>

      <AntesDespues />
      <Limpiar />
      <Servicios onElegir={(s) => { setServicio(s); irACotizar(); }} />

      <div id="cotizar">
        <Cotizador servicio={servicio} onServicio={setServicio} />
      </div>
      <Resenas />

      <p className="nota" style={{ maxWidth: 1100, margin: "0 auto 64px", padding: "12px 16px" }}>
        Nota honesta: de inicio no se ofrece pulido ni cerámico, porque aún
        no le sabemos. Solo limpieza y detallado.
      </p>

      <button className="cotizar-fijo" onClick={irACotizar}>
        Cotizar ahora
      </button>
    </>
  );
}
