import React, { useState, useEffect } from "react";
import "./reservas.css";
import "./resPendiente.css";

const ReservasHechas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <header>
        <h1 className="titulo">Historial de Reservas</h1>
      </header>
      <div className="header-bottom">
        <div className="menu-right">
          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li onClick={() => navigate("/cobros")}>Cobros</li>
            <li onClick={() => navigate("/reservas")}>Reservas</li>
            <li onClick={() => navigate("/historial")}>Socios agregados</li>
          </ul>
        </div>
      </div>
      <main className="container">
        {loading && <p>Cargando reservas...</p>}
        {!loading && reservas.length === 0 && <p>No hay reservas realizadas</p>}

        {reservas.map((reserva) => (
          <section className="reserva-card" key={reserva.id}>
            <h2>Reserva del Socio #{reserva.socio}</h2>
            <div className="info-general">
              <p>
                <strong>Facilidad:</strong> {reserva.facilidad || "—"}
              </p>
              <p>
                <strong>Fecha:</strong> {reserva.fecha}
              </p>
              <p>
                <strong>Hora de inicio:</strong> {reserva.hora}
              </p>
              <p>
                <strong>Duración:</strong> {reserva.duracion} horas
              </p>
            </div>
            {reserva.utensilios && reserva.utensilios.length > 0 && (
              <div className="utensilios-box">
                <h3>Utensilios Reservados</h3>
                <ul>
                  {reserva.utensilios.map((u, i) => (
                    <li key={i}>
                      {u} — <strong>{reserva.cantidad[i]} unidad(es)</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </main>
    </div>
  );
};

export default ReservasHechas;
