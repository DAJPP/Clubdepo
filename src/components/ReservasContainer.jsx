import { useState } from "react";
import Reservas from "./Reservas";
import ReservasPendientes from "./ReservasPendientes";
import ReservasHechas from "./reservasHechas";
import "./reservas.css";

function ReservasContainer() {
  const [pestana, setPestana] = useState("form");

  return (
    <div className="reserva-container">
      <nav className="navMenu">
        <button className="btnFunciones" onClick={() => setPestana("form")}>
          Reservar
        </button>
        <button
          className="btnFunciones"
          onClick={() => setPestana("pendientes")}
        >
          Pendientes
        </button>
        <button className="btnFunciones" onClick={() => setPestana("hechas")}>
          Historial
        </button>
      </nav>

      <div className="reserva-pestanas">
        {pestana === "form" && <Reservas />}
        {pestana === "pendientes" && <ReservasPendientes />}
        {pestana === "hechas" && <ReservasHechas />}
      </div>
    </div>
  );
}

export default ReservasContainer;
