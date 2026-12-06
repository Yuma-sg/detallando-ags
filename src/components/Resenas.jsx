// Paso 8 de la guía — Paquetes y reseñas.
// Precios reales tuyos, no inventados: si aún no los defines, deja
// "Cotizar". Reseñas reales con nombre y permiso, no inventadas.
export default function Resenas() {
  return (
    <section>
      <h2>Paquetes y reseñas</h2>
      <div className="tarjetas">
        <div className="tarjeta"><h3>Básico</h3><p>Limpieza exterior e interior.</p><button className="secundario">Cotizar</button></div>
        <div className="tarjeta"><h3>Completo</h3><p>Detallado a fondo, interior y exterior.</p><button className="secundario">Cotizar</button></div>
        <div className="tarjeta"><h3>Casa / Oficina</h3><p>Limpieza de espacios, a domicilio.</p><button className="secundario">Cotizar</button></div>
      </div>
      <p className="nota">TODO: pon aquí los precios reales cuando los definas, y 3 reseñas reales de clientes con su nombre (con permiso).</p>
    </section>
  );
}
