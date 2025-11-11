import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./reservas.css";

function Reservas() {
  const navigate = useNavigate();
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

  const handleSubmit = (e) => {
    e.preventDefault();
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
    <div>
      {/* Header principal */}
      <h1 className="headercolor">Reservas</h1>

      {/* Mini menú debajo del header */}
      <div className="header-bottom">
        <div className="menu-right">
          <ul>
            <li>
              <span onClick={() => navigate("/")}>Home</span>
            </li>
            <li>
              <span onClick={() => navigate("/socios")}>Socios</span>
            </li>
            <li>
              <span onClick={() => navigate("/cobro")}>Cobros</span>
            </li>
            <li>
              <span onClick={() => navigate("/reservas")}>Reservas</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Formulario principal */}
      <div className="rc-container">
        <form onSubmit={handleSubmit}>
          <div className="rc-field">
            <label className="rc-label">ID Socio:</label>
            <input
              type="text"
              id="socio"
              name="socio"
              required
              className="rc-input"
            />
          </div>

          <p className="rc-label">¿Qué desea reservar?</p>

          <label className="rc-label">
            <input
              type="checkbox"
              checked={mostrarFacilidades}
              onChange={() => setMostrarFacilidades(!mostrarFacilidades)}
            />{" "}
            Facilidades
          </label>

          <label className="rc-label">
            <input
              type="checkbox"
              checked={mostrarUtensilios}
              onChange={() => setMostrarUtensilios(!mostrarUtensilios)}
            />{" "}
            Utensilios
          </label>

          {mostrarFacilidades && (
            <div className="rc-field">
              <label className="rc-label">Tipo de facilidad:</label>
              <select id="facilidad" name="facilidad" className="rc-select">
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
            <div className="rc-field">
              {utensilios.map((u) => (
                <div key={u.id} className="rc-utensilio">
                  <label className="rc-label">Seleccione utensilio:</label>
                  <select
                    value={u.value}
                    onChange={(e) =>
                      handleUtensilioChange(u.id, e.target.value, u.cantidad)
                    }
                    className="rc-select"
                  >
                    <option value="">Seleccione un utensilio</option>
                    <option value="chalecosFlotadores">
                      Chalecos flotadores
                    </option>
                    <option value="kitCumpleanos">Kit de cumpleaños</option>
                    <option value="pelotasBasquet">Pelotas de básquet</option>
                    <option value="pelotasFutbol">Pelotas de fútbol</option>
                    <option value="pelotasTenis">Pelotas de tenis</option>
                  </select>

                  <label className="rc-label">Cantidad:</label>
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
                    className="rc-input"
                  />

                  {u.id !== 1 && (
                    <button
                      type="button"
                      className="rc-btn rc-btn-remove"
                      onClick={() => eliminarUtensilio(u.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="rc-btn rc-btn-add"
                onClick={agregarUtensilio}
              >
                +
              </button>
            </div>
          )}

          <div className="rc-field">
            <label className="rc-label">Fecha:</label>
            <input
              type="date"
              id="fecha"
              name="fecha"
              required
              className="rc-input"
            />
          </div>

          <div className="rc-field">
            <label className="rc-label">Hora de inicio:</label>
            <select id="hora" name="hora" className="rc-select">
              {["08", "09", "10", "11", "12", "13", "14", "15", "16", "17"].map(
                (h) => (
                  <option key={h} value={`${h}:00`}>
                    {h}:00
                  </option>
                )
              )}
            </select>
          </div>

          <div className="rc-field">
            <label className="rc-label">Duración (en horas, máx. 5):</label>
            <select id="duracion" name="duracion" className="rc-select">
              {[1, 2, 3, 4, 5].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="rc-botones">
            <button type="submit" className="rc-btn rc-btn-submit">
              Guardar
            </button>
            <button type="reset" className="rc-btn rc-btn-reset">
              Borrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Reservas;
