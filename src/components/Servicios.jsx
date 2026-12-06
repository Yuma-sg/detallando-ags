// Paso 6 de la guía — Servicios (autos, motos, casas, oficinas).
// Cuatro tarjetas grandes, una por servicio. Cada botón lleva directo al
// cotizador con ese servicio ya elegido: eso es lo que hace que la
// cotización sea de 3 toques en vez de un formulario largo.
const SERVICIOS = [
  { id: "Auto", texto: "Lavado y detallado completo, interior y exterior." },
  { id: "Moto", texto: "Limpieza y detallado para moto, a domicilio." },
  { id: "Casa", texto: "Limpieza y detallado de hogar, lo que se pueda limpiar." },
  { id: "Oficina", texto: "Limpieza de oficinas y espacios de trabajo." },
];

export default function Servicios({ onElegir }) {
  return (
    <section>
      <h2>Servicios</h2>
      <p>Elige qué quieres limpiar. Te llevamos al cotizador con eso ya elegido.</p>
      <div className="tarjetas">
        {SERVICIOS.map((s) => (
          <div className="tarjeta" key={s.id}>
            <h3>{s.id}</h3>
            <p>{s.texto}</p>
            <button className="secundario" onClick={() => onElegir(s.id)}>
              Cotizar {s.id}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
