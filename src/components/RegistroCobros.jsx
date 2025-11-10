import React, { useState } from "react";
import "./RCobros.css";

const RegistroCobros = () => {
  const [formData, setFormData] = useState({
    socio: "",
    monto: "",
    fecha: "",
    descripcion: "",
    metodo: "",
    estado: "",
    diasSinPagar: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calcularDiasSinPagar = (fecha) => {
    const fechaSeleccionada = new Date(fecha);
    const hoy = new Date();
    const diferencia = Math.floor(
      (hoy - fechaSeleccionada) / (1000 * 60 * 60 * 24)
    );
    return diferencia > 0 ? diferencia : 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cobro registrado correctamente ✅");
    console.log("Datos registrados:", formData);
  };

  const handleFechaChange = (e) => {
    const nuevaFecha = e.target.value;
    const dias = calcularDiasSinPagar(nuevaFecha);
    setFormData((prev) => ({
      ...prev,
      fecha: nuevaFecha,
      diasSinPagar: dias,
    }));
  };

  const handleReset = () => {
    setFormData({
      socio: "",
      monto: "",
      fecha: "",
      descripcion: "",
      metodo: "",
      estado: "",
      diasSinPagar: "",
    });
  };

  return (
    <div className="rc-container">
      <header className="rc-header">
        <h1 className="rc-title">Registro de Cobros</h1>
      </header>

      <main className="rc-main">
        <form className="rc-form" onSubmit={handleSubmit} onReset={handleReset}>
          <div className="rc-field">
            <label htmlFor="socio" className="rc-label">
              ID Socio:
            </label>
            <input
              type="text"
              id="socio"
              name="socio"
              className="rc-input rc-input-text"
              value={formData.socio}
              onChange={handleChange}
              required
            />
          </div>

          <div className="rc-field">
            <label htmlFor="monto" className="rc-label">
              Monto:
            </label>
            <input
              type="number"
              id="monto"
              name="monto"
              min="0"
              className="rc-input rc-input-number"
              value={formData.monto}
              onChange={handleChange}
              required
            />
          </div>

          <div className="rc-field">
            <label htmlFor="fecha" className="rc-label">
              Fecha:
            </label>
            <input
              type="date"
              id="fecha"
              name="fecha"
              className="rc-input rc-input-date"
              value={formData.fecha}
              onChange={handleFechaChange}
              required
            />
          </div>

          <div className="rc-field">
            <label htmlFor="descripcion" className="rc-label">
              Descripción:
            </label>
            <select
              id="descripcion"
              name="descripcion"
              className="rc-select rc-select-descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione una opción</option>
              <option value="mensualidad">Mensualidad</option>
              <option value="inscripcion">Inscripción</option>
            </select>
          </div>

          <div className="rc-field">
            <label htmlFor="metodo" className="rc-label">
              Método de Pago:
            </label>
            <select
              id="metodo"
              name="metodo"
              className="rc-select rc-select-metodo"
              value={formData.metodo}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un método</option>
              <option value="efectivo">Efectivo</option>
              <option value="tarjeta">Tarjeta de Crédito/Débito</option>
            </select>
          </div>

          <div className="rc-field">
            <label htmlFor="estado" className="rc-label">
              Estado de Cobro:
            </label>
            <select
              id="estado"
              name="estado"
              className="rc-select rc-select-estado"
              value={formData.estado}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un estado</option>
              <option value="pagado">Pagado</option>
              <option value="pendiente">Pendiente</option>
              <option value="vencido">Vencido</option>
              <option value="anulado">Anulado</option>
            </select>
          </div>

          <div className="rc-field">
            <label htmlFor="diasSinPagar" className="rc-label">
              Días sin pagar:
            </label>
            <input
              type="text"
              id="diasSinPagar"
              name="diasSinPagar"
              className="rc-input rc-input-readonly"
              value={formData.diasSinPagar}
              readOnly
            />
          </div>

          <div className="rc-botones">
            <button type="submit" className="rc-btn rc-btn-submit">
              Registrar Cobro
            </button>
            <button type="reset" className="rc-btn rc-btn-reset">
              Limpiar
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default RegistroCobros;
