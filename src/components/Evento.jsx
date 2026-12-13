import "../estilos/evento.css";

export default function Evento({ evento, estilo }) {
  const fondoColor = estilo.color?.startsWith("#")
    ? { backgroundColor: estilo.color }
    : {};

  // El título de los aniversarios sincronizados ya puede incluir el engranaje.
  // Mostrar un solo icono cuando el estilo de la categoría lo proporciona.
  const tituloVisible = evento.tipo?.toLowerCase() === "aniversario rotario" &&
    estilo.emoji === "⚙️"
    ? evento.titulo.trim().replace(/^⚙\uFE0F?\s*/, "")
    : evento.titulo.trim();

  // 🟢 Log para debug
  console.log("🟢 Evento:", evento.titulo, "| Mostrar:", evento.mostrar, "| Tipo:", evento.tipo);

  return (
    <div
      className="evento"
      style={fondoColor}
      title={`${estilo.emoji} ${tituloVisible}`}
    >
      <div className="font-semibold">
        <span title={evento.tipo}>{estilo.emoji}</span>{" "}
      {evento.tipo?.toLowerCase() === "cumpleaños" && evento.fechaObj && evento.origen !== "padron-rotary-almafuerte-v1"
      ? (() => {
          const edad = new Date().getFullYear() - evento.fechaObj.getFullYear();
          return `${evento.titulo.trim()}${edad > 0 ? ` (${edad})` : ""}`;
        })()
      : tituloVisible}
      </div>

      {evento.horaInicio &&
        !evento.sinHora &&
        !["cumpleaños", "feriado", "efeméride"].includes(evento.tipo?.toLowerCase()) && (
          <div className="text-gray-700">
            🕒 {evento.horaInicio}
            {evento.horaFin ? ` - ${evento.horaFin}` : ""}
          </div>
      )}

      {evento.detalles && (
        <div className="text-gray-700">{evento.detalles}</div>
      )}
    </div>
  );
}
