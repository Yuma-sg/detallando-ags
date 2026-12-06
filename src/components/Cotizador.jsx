// Paso 7 de la guía — Cotizador por WhatsApp en 3 toques.
// 1) ¿Qué quieres limpiar?  2) ¿Dónde?  3) Mandar por WhatsApp.
// Sin backend ni base de datos: el mensaje llega como un chat normal.
// TODO (no inventar): pon aquí tu número REAL de WhatsApp del negocio,
// con código de país, sin espacios ni +. Ej.: 5214491234567.
// Mientras esté vacío, el botón avisa en vez de abrir WhatsApp.
import { useState } from "react";

const WHATSAPP_NUMBER = ""; // <-- TU NÚMERO AQUÍ, ej. "5214491234567"

export default function Cotizador({ servicio, onServicio }) {
  const [lugar, setLugar] = useState("");

  const mandar = () => {
    if (!WHATSAPP_NUMBER) {
      alert("Falta tu número de WhatsApp del negocio en Cotizador.jsx (WHATSAPP_NUMBER).");
      return;
    }
    const texto = `Hola Detallando Ags, quiero cotizar ${servicio} en ${lugar}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`, "_blank");
  };

  return (
    <section>
      <h2>Cotiza en 3 toques</h2>
      <p>1) ¿Qué quieres limpiar?</p>
      <div className="tarjetas">
        {["Auto", "Moto", "Casa", "Oficina"].map((s) => (
          <button key={s} className={servicio === s ? "" : "secundario"} onClick={() => onServicio(s)}>
            {s}
          </button>
        ))}
      </div>
      <p style={{ marginTop: 24 }}>2) ¿Dónde? (tu zona o dirección corta en Aguascalientes)</p>
      <input
        value={lugar}
        onChange={(e) => setLugar(e.target.value)}
        placeholder="Ej. Sur, cerca del INEGI"
        aria-label="¿Dónde?"
        style={{ fontSize: "1.15rem", padding: "16px 20px", borderRadius: 12, width: "100%", maxWidth: 520 }}
      />
      <p style={{ marginTop: 24 }}>3) Mándalo por WhatsApp</p>
      <button onClick={mandar} disabled={!servicio || !lugar}>
        Mandar por WhatsApp
      </button>
      {!WHATSAPP_NUMBER && (
        <p className="nota">Falta tu número real de WhatsApp del negocio — sin él, el botón no abre WhatsApp.</p>
      )}
    </section>
  );
}
