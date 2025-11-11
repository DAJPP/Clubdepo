import React from "react";
import { getAuth, signOut } from "firebase/auth";
import appFirebase from "../Credenciales";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import ImagenLogo from "../assets/LOGo.jpg";

const auth = getAuth(appFirebase);

const Home = ({ correoUsuario }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="home-container">
      {/* Header principal */}
      <header className="headercolor">
        <h2>Sistema de Gestión Administrativa</h2>
        <p className="welcome">
          Bienvenido <span>{correoUsuario}</span>
        </p>
      </header>

      {/* Mini menú debajo del header */}
      <nav className="mini-menu">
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
      </nav>

      {/* Contenido principal */}
      <div className="main-content">
        <div className="watermark">
          <img src={ImagenLogo} alt="Logo" />
        </div>
      </div>
    </div>
  );
};

export default Home;
