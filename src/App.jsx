import { useState, useEffect } from "react";
import appFirebase from "./Credenciales";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Login from "./components/Login";
import Home from "./components/Home";
import Inscripcion from "./components/inscripcion";

import "./App.css";
import Usuarios from "./components/Usuarios";

const auth = getAuth(appFirebase);

function App() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioFirebase) => {
      if (usuarioFirebase) {
        setUsuario(usuarioFirebase);
      } else {
        setUsuario(null);
      }
    });

    // Limpia el listener al desmontar el componente
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      {usuario ? (
        <Routes>
          <Route path="/" element={<Home correoUsuario={usuario.email} />} />
          <Route path="/inscripcion" element={<Inscripcion />} />
          <Route path="/usuarios" element={<Usuarios />} />
        </Routes>
      ) : (
        <Login />
      )}
    </Router>
  );
}

export default App;
