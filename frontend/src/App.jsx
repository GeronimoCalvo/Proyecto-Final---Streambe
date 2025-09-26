import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./styles.css";

export default function App() {
  const [requests, setRequests] = useState([]);
  const [range, setRange] = useState([null, null]);
  const [type, setType] = useState("Vacaciones");
  const [name, setName] = useState("");

  const handleAddRequest = () => {
    if (!name.trim()) return alert("Ingresá un nombre");
    if (!range[0] || !range[1])
      return alert("Seleccioná un rango de fechas en el calendario");

    const from = range[0].toISOString().split("T")[0];
    const to = range[1].toISOString().split("T")[0];

    setRequests((prev) => [
      ...prev,
      {
        id: Date.now(),
        name,
        type,
        from,
        to,
      },
    ]);

    setName("");
    setRange([null, null]);
  };

  const tileClassName = ({ date }) => {
    for (const req of requests) {
      const from = new Date(req.from);
      const to = new Date(req.to);
      if (date >= from && date <= to) {
        if (req.type === "Vacaciones") return "vacaciones-day";
        if (req.type === "Baja médica") return "bajamedica-day";
      }
    }
    return null;
  };

  return (
    <div className="page-container">
      <h1 className="title"> Gestor de Vacaciones</h1>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="card">
        <Calendar
          selectRange={true}
          value={range}
          onChange={setRange}
          tileClassName={tileClassName}
          className="big-calendar"
        />

        {/* Formulario */}
        <div className="form-section">
          <input
            type="text"
            placeholder="Nombre del empleado"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="select"
          >
            <option value="Vacaciones">Vacaciones</option>
            <option value="Baja médica">Baja médica</option>
          </select>

          <button onClick={handleAddRequest} className="btn-guardar">
            Guardar
          </button>
        </div>
      </div>

      {/* LISTA DE SOLICITUDES */}
      <h2 className="subtitle">📅 Solicitudes</h2>
      <div className="requests-list">
        {requests.length === 0 ? (
          <p className="empty">No hay solicitudes todavía.</p>
        ) : (
          requests.map((req) => (
            <div
              key={req.id}
              className={`request-card ${
                req.type === "Vacaciones" ? "vacaciones-card" : "bajamedica-card"
              }`}
            >
              <div className="request-header">
                <span className="request-name">{req.name}</span>
                <span className="request-type">{req.type}</span>
              </div>
              <div className="request-dates">
                {req.from} → {req.to}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
