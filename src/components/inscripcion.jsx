import React, { useState } from "react";
import "./inscripcion.css";
import appFirebase from "../Credenciales";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const db = getFirestore(appFirebase);

const Inscripcion = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    cedula: "",
    telefono: "",
    correo: "",
    telefonoEmergency: "",
    EParentezco: "",
    Age: "",
    genero: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Datos que se enviarán:", formData);

    try {
      await addDoc(collection(db, "socios"), {
        ...formData,
        fechaRegistro: new Date(),
      });

      alert("✅ Socio registrado correctamente");

      setFormData({
        nombre: "",
        cedula: "",
        telefono: "",
        correo: "",
        telefonoEmergency: "",
        EParentezco: "",
        Age: "",
        genero: "",
      });
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("❌ Ocurrió un error al guardar los datos");
    }
  };

  return (
    <div className="inscripcion-container py-5">
      <h1 className="inscripcion-headercolor">Inscripción</h1>

      <div className="inscripcion-header-bottom">
        <div className="inscripcion-menu-right">
          <ul>
            <li>
              <a className="inscripcion-link" href="/">
                Home
              </a>
            </li>
            <li>
              <a className="inscripcion-link" href="#">
                Socios
              </a>
            </li>
            <li>
              <a className="inscripcion-link" href="#">
                Entrada
              </a>
            </li>
            <li>
              <a className="inscripcion-link" href="#">
                Reservas
              </a>
            </li>
            <li>
              <a className="inscripcion-link" href="#">
                Cobro
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className="inscripcion-card shadow-lg p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
        <h3 className="inscripcion-title text-center mb-4 text-primary">
          Inscripción de Socio
        </h3>

        <form onSubmit={handleSubmit} className="inscripcion-form">
          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Nombre completo</label>
            <input
              type="text"
              name="nombre"
              className="inscripcion-input"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Cédula</label>
            <input
              type="text"
              name="cedula"
              className="inscripcion-input"
              value={formData.cedula}
              onChange={handleChange}
              placeholder="Ej: 001-1234567-8"
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              className="inscripcion-input"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Ej: 809-555-1234"
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Género</label>
            <select
              name="genero"
              className="inscripcion-select"
              value={formData.genero}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona tu género</option>
              <option value="femenino">Femenino</option>
              <option value="masculino">Masculino</option>
              <option value="otro">Otro</option>
              <option value="prefiero_no_decirlo">Prefiero no decirlo</option>
            </select>
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              className="inscripcion-input"
              value={formData.correo}
              onChange={handleChange}
              placeholder="Ej: usuario@correo.com"
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Fecha de nacimiento</label>
            <input
              type="date"
              name="Age"
              className="inscripcion-input"
              value={formData.Age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Contacto de emergencia</label>
            <input
              type="tel"
              name="telefonoEmergency"
              className="inscripcion-input"
              value={formData.telefonoEmergency}
              onChange={handleChange}
              placeholder="Ej: 809-555-1234"
              required
            />
          </div>

          <div className="inscripcion-group mb-3">
            <label className="inscripcion-label">Parentesco</label>
            <select
              name="EParentezco"
              className="inscripcion-select"
              value={formData.EParentezco}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona parentesco</option>
              <option value="Padre">Padre</option>
              <option value="Madre">Madre</option>
              <option value="Hermano(a)">Hermano(a)</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <button type="submit" className="inscripcion-btn">
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Inscripcion;
