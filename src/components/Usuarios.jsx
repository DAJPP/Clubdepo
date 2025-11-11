import React from "react";
import { Link } from "react-router-dom";
import "./Usuarios.css";

const Usuarios = () => {
  return (
    <div className="usuarios-container">
      {/* Encabezado */}
      <h1 className="usuarios-headercolor">Lista de Usuarios</h1>

      {/* Menú de navegación */}
      <div className="usuarios-header-bottom">
        <div className="usuarios-menu-right">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/socios">Socios</Link>
            </li>
            <li>
              <Link to="/reservas">Reservas</Link>
            </li>
            <li>
              <Link to="/reservas">Reservas</Link>
            </li>
            <li>
              <Link to="/cobro">Cobro</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="usuarios-contenido">
        <p className="usuarios-texto">
          Aquí se mostrará la lista de usuarios registrados en el sistema.
        </p>
      </div>
    </div>
  );
};

export default Usuarios;
