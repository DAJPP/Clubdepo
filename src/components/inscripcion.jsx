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
    <div className="container py-5">
      <h1 className="headercolor">Inscripción</h1>

      <div className="header-bottom">
        <div className="menu-right">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="#">Socios</a>
            </li>
            <li>
              <a href="#">Entrada</a>
            </li>
            <li>
              <a href="#">Reservas</a>
            </li>
            <li>
              <a href="#">Cobro</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4 text-primary">Inscripción de Socio</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre completo</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              value={formData.nombre}
              a
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Cédula</label>
            <input
              type="text"
              name="cedula"
              className="form-control"
              value={formData.cedula}
              onChange={handleChange}
              placeholder="Ej: 001-1234567-8"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Teléfono</label>
            <input
              type="tel"
              name="telefono"
              className="form-control"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Ej: 809-555-1234"
              required
            />
          </div>

          {/* Select de género */}
          <div className="mb-3">
            <label className="form-label">Género</label>
            <select
              name="genero"
              className="form-control"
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

          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              className="form-control"
              value={formData.correo}
              onChange={handleChange}
              placeholder="Ej: usuario@correo.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de nacimiento</label>
            <input
              type="date"
              name="Age"
              className="form-control"
              value={formData.Age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contacto de emergencia</label>
            <input
              type="tel"
              name="telefonoEmergency"
              className="form-control"
              value={formData.telefonoEmergency}
              onChange={handleChange}
              placeholder="Ej: 809-555-1234"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Parentesco</label>
            <select
              name="EParentezco"
              className="form-control"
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

          <button type="submit" className="btn btn-primary w-100">
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Inscripcion;
