import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./reservas.css";

function Reservas() {
  const navigate = useNavigate(); // <-- Arreglado aquí
  const [mostrarFacilidades, setMostrarFacilidades] = useState(false);
  const [mostrarUtensilios, setMostrarUtensilios] = useState(false);
  const [utensilios, setUtensilios] = useState([
    { id: 1, value: "", cantidad: 1 },
  ]);

  const agregarUtensilio = () => {
    if (utensilios.length >= 3) {
      alert("Solo se pueden agregar hasta 3 utensilios.");
      return;
    }
    setUtensilios([...utensilios, { id: Date.now(), value: "", cantidad: 1 }]);
  };

  const eliminarUtensilio = (id) => {
    setUtensilios(utensilios.filter((u) => u.id !== id));
  };

  const handleUtensilioChange = (id, value, cantidad) => {
    setUtensilios(
      utensilios.map((u) =>
        u.id === id ? { ...u, value: value, cantidad: cantidad } : u
      )
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Aquí puedes manejar la lógica de guardar la reserva
    const datosReserva = {
      socio: e.target.socio.value,
      facilidad: mostrarFacilidades ? e.target.facilidad.value : "",
      utensilios: mostrarUtensilios ? utensilios.map((u) => u.value) : [],
      cantidad: mostrarUtensilios ? utensilios.map((u) => u.cantidad) : [],
      fecha: e.target.fecha.value,
      hora: e.target.hora.value,
      duracion: e.target.duracion.value,
      estado: "hecha",
    };
    console.log("Reserva enviada:", datosReserva);
    alert("Reserva registrada ✅");
  };

  return (
    <div className="reserva-container">
      <header className="reserva-header">
        <h1 className="titulo reserva-title">Reservas</h1>
      </header>

      <div className="reserva-header-bottom">
        <div className="menu-right">
          <ul className="reserva-menu-list">
            <li className="reserva-menu-item" onClick={() => navigate("/")}>
              Home
            </li>
            <li
              className="reserva-menu-item"
              onClick={() => navigate("/cobros")}
            >
              Cobros
            </li>
            <li
              className="reserva-menu-item"
              onClick={() => navigate("/reservas")}
            >
              Reservas
            </li>
            <li
              className="reserva-menu-item"
              onClick={() => navigate("/historial")}
            >
              Socios agregados
            </li>
          </ul>
        </div>
      </div>

      <main className="reserva-main">
        <form
          id="formReservas"
          className="reserva-form"
          onSubmit={handleSubmit}
        >
          <label htmlFor="socio" className="reserva-label">
            ID Socio:
          </label>
          <input
            type="text"
            id="socio"
            name="socio"
            required
            className="reserva-input"
          />

          <p className="reserva-question">¿Qué desea reservar?</p>

          <label className="reserva-label-checkbox">
            <input
              type="checkbox"
              checked={mostrarFacilidades}
              onChange={() => setMostrarFacilidades(!mostrarFacilidades)}
              className="reserva-input-checkbox"
            />{" "}
            Facilidad
          </label>

          <label className="reserva-label-checkbox">
            <input
              type="checkbox"
              checked={mostrarUtensilios}
              onChange={() => setMostrarUtensilios(!mostrarUtensilios)}
              className="reserva-input-checkbox"
            />{" "}
            Utensilios
          </label>

          {mostrarFacilidades && (
            <div id="bloqueFacilidades" className="reserva-block">
              <label htmlFor="facilidad" className="reserva-label">
                Tipo de facilidades:
              </label>
              <select
                id="facilidad"
                name="facilidad"
                className="reserva-select"
              >
                <option value="">Seleccione una facilidad</option>
                <option value="basquet">Básquet</option>
                <option value="futbol">Fútbol</option>
                <option value="tenis">Tenis</option>
                <option value="beisbol">Béisbol</option>
                <option value="voleibol">Voleibol</option>
                <option value="piscina">Piscina</option>
                <option value="eventos">Área de eventos</option>
              </select>
            </div>
          )}

          {mostrarUtensilios && (
            <div id="bloqueUtensilios" className="reserva-block">
              {utensilios.map((u) => (
                <div key={u.id} className="reserva-utensilio-item">
                  <label className="reserva-label">Seleccione utensilio:</label>
                  <select
                    name="utensilios"
                    value={u.value}
                    onChange={(e) =>
                      handleUtensilioChange(u.id, e.target.value, u.cantidad)
                    }
                    className="reserva-select"
                  >
                    <option value="">Seleccione un utensilio</option>
                    <option value="chalecosFlotadores">
                      Chalecos flotadores
                    </option>
                    <option value="kitCumpleanos">Kit de cumpleaños</option>
                    <option value="pelotasBasquet">Pelotas de básquet</option>
                    <option value="chalecosBasquet">Chalecos de básquet</option>
                    <option value="pelotasFutbol">Pelotas de fútbol</option>
                    <option value="chalecosFutbol">Chalecos de fútbol</option>
                    <option value="conosFutbol">Conos de fútbol</option>
                    <option value="pelotasTenis">Pelotas de tenis</option>
                    <option value="raquetasTenis">Raquetas de tenis</option>
                    <option value="pelotasBeisbol">Pelotas de béisbol</option>
                    <option value="batesBeisbol">Bates de béisbol</option>
                    <option value="guantesBeisbol">Guantes de béisbol</option>
                  </select>

                  <label className="reserva-label">Cantidad:</label>
                  <input
                    type="number"
                    min="1"
                    max="3"
                    value={u.cantidad}
                    onChange={(e) =>
                      handleUtensilioChange(
                        u.id,
                        u.value,
                        parseInt(e.target.value)
                      )
                    }
                    className="reserva-input-number"
                  />

                  {u.id !== 1 && (
                    <button
                      type="button"
                      className="reserva-btn-remove"
                      onClick={() => eliminarUtensilio(u.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              ))}
              <button
                id="btnPlus"
                type="button"
                onClick={agregarUtensilio}
                className="reserva-btn-add"
              >
                +
              </button>
            </div>
          )}

          <label htmlFor="fecha" className="reserva-label">
            Fecha:
          </label>
          <input
            type="date"
            id="fecha"
            name="fecha"
            required
            className="reserva-input"
          />

          <label htmlFor="hora" className="reserva-label">
            Hora de inicio:
          </label>
          <select id="hora" name="hora" className="reserva-select">
            {["08", "09", "10", "11", "12", "13", "14", "15", "16", "17"].map(
              (h) => (
                <option key={h} value={`${h}:00`}>
                  {h}:00
                </option>
              )
            )}
          </select>

          <label htmlFor="duracion" className="reserva-label">
            Duración (en horas, máx. 5):
          </label>
          <select id="duracion" name="duracion" className="reserva-select">
            {[1, 2, 3, 4, 5].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <button type="submit" className="reserva-btn-save">
            Guardar
          </button>
          <button type="reset" className="reserva-btn-reset">
            Borrar
          </button>
        </form>
      </main>
    </div>
  );
}

export default Reservas;
