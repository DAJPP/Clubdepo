import React from "react";
import { Link } from "react-router-dom";
import "./Usuarios.css";
import appFirebase from "../Credenciales";

const Usuarios = () => {
  return (
    <div>
      {/* Título principal */}
      <h1 className="headercolor">Lista de Usuarios</h1>

      {/* Menú de navegación */}
      <div className="header-bottom">
        <div className="menu-right">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/socios">Socios</Link>
            </li>
            <li>
              <Link to="/entrada">Entrada</Link>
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
      <div className="contenido-usuarios">
        <p className="texto-bienvenida">
          Aquí se mostrará la lista de usuarios registrados en el sistema.
        </p>
      </div>
    </div>
  );
};

export default Usuarios;
