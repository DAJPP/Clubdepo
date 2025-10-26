import { useState } from "react";
import Imagen from "../assets/LOGo.jpg";
import ImagenProfile from "../assets/usuariologo.png";
import appFirebase from "../Credenciales";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore"; // 👈 Importar Firestore

const auth = getAuth(appFirebase);
const db = getFirestore(appFirebase); // 👈 Inicializar la base de datos

const Login = () => {
  const [Registrando, setRegistrando] = useState(false);

  const functAuthentication = async (e) => {
    e.preventDefault();
    const correo = e.target.email.value;
    const contrasena = e.target.password.value;

    try {
      if (Registrando) {
        // Crear usuario en Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          correo,
          contrasena
        );

        const user = userCredential.user;

        // 👇 Guardar información adicional del usuario en Firestore
        await setDoc(doc(db, "usuarios", user.uid), {
          correo: correo,
          fechaCreacion: new Date(),
          rol: "administrador", // puedes cambiar el rol si deseas
        });

        alert("✅ Usuario registrado correctamente");
      } else {
        await signInWithEmailAndPassword(auth, correo, contrasena);
        alert("✅ Inicio de sesión exitoso");
      }
    } catch (error) {
      console.error("Error al autenticar:", error);
      alert("❌ Error: " + error.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center align-items-center">
        {/* columna más pequeña */}
        <div className="col-md-4 mb-4">
          <div className="Padre d-flex justify-content-center">
            <div className="card card-body shadow-lg border-0 rounded-4 text-center">
              <img
                src={ImagenProfile}
                alt="Usuario"
                className="estilo-profile rounded-circle mb-3 mx-auto"
                width="100"
                height="100"
              />

              <form
                className="d-flex flex-column gap-3"
                onSubmit={functAuthentication}
              >
                <input
                  type="text"
                  placeholder="Ingresar Email"
                  className="form-control Cajatexto"
                  id="email"
                />
                <input
                  type="password"
                  placeholder="Ingresar Contraseña"
                  className="form-control Cajatexto"
                  id="password"
                />
                <button type="submit" className="btn btn-primary btnForm">
                  {Registrando ? "Registrate" : "Inicia Sesión"}
                </button>
              </form>

              <h4 className="mt-4">
                {Registrando ? "Si ya tienes cuenta" : "¿No tienes cuenta?"}
                <button
                  className="btn btn-outline-secondary w-75 mt-2"
                  onClick={() => setRegistrando(!Registrando)}
                >
                  {Registrando ? "Inicia sesión" : "Registrate"}
                </button>
              </h4>
            </div>
          </div>
        </div>

        {/* columna más grande */}
        <div className="col-md-8 text-center">
          <img
            src={Imagen}
            alt="Logo del club"
            className="tamano-imagen img-fluid rounded-4 shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
