import React, { useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import appFirebase from "../Credenciales";
import { useNavigate } from "react-router-dom";
import "./Home.css"; // Importamos los estilos externos
import ImagenLogo from "../assets/LOGo.jpg";

const auth = getAuth(appFirebase);

const Home = ({ correoUsuario }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="home-container">
      {/* Sidebar */}
      <div className={`sidebar ${menuOpen ? "open" : ""}`}>
        <h3 className="sidebar-title">Menú</h3>
        <ul>
          <li onClick={() => navigate("/inscripcion")}>
            Inscripción de Socios
          </li>

          <li onClick={() => navigate("/Usuarios")}>Usuarios Registrados</li>
          <li onClick={() => navigate("/RegistroCobros")}>Cobros</li>
          <li onClick={() => navigate("/Reservas")}>Reservas</li>

          <li onClick={() => navigate("/configuracion")}>Configuración</li>
          <li onClick={handleLogout} className="logout">
            Cerrar Sesión
          </li>
        </ul>
      </div>

      {/* Contenido principal */}
      <div className="main-content">
        {/* Botón de menú */}
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        {/* Bienvenida */}
        <div className="welcome-text">
          <h2>
            Bienvenido <span>{correoUsuario}</span>
          </h2>
          <p>Sistema de Gestión Administrativa</p>
        </div>

        {/* Marca de agua */}
        <div className="watermark">
          <img src={ImagenLogo} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Home;
