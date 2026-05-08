import "../styles/Login.css";

import { Link, useNavigate } from "react-router-dom";

import { useState } from "react";

const Login = () => {

    const navigate = useNavigate();

    // ESTADOS

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [mensaje, setMensaje] = useState("");

    // LOGIN

    const iniciarSesion = async (e) => {

        e.preventDefault();

        try{

            const respuesta = await fetch(
                "http://localhost:3000/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await respuesta.json();

            // ERROR LOGIN

            if(!respuesta.ok){

                setMensaje(data.mensaje);

                return;
            }

            // GUARDAR USUARIO

            localStorage.setItem(
                "usuario",
                JSON.stringify(data.usuario)
            );

            // REDIRIGIR

            navigate("/inicio");

        }catch(error){

            console.log(error);

            setMensaje("Error conectando al servidor");
        }
    };

    return (

        <div className="contenedor">

            <div className="loginbox">

                <h1>Login</h1>

                <form onSubmit={iniciarSesion}>

                    <input
                        type="email"
                        placeholder="Correo electronico"

                        value={email}

                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <input
                        type="password"
                        placeholder="Contraseña"

                        value={password}

                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <button type="submit">
                        Ingresar
                    </button>

                </form>

                {mensaje && (
                    <p className="mensaje">
                        {mensaje}
                    </p>
                )}

                <Link
                    to="/registro"
                    className="registro"
                >
                    Registrarse
                </Link>

            </div>

        </div>
    );
};

export default Login;