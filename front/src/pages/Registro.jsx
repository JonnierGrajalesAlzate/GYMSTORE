import "../styles/Login.css";

import { Link, useNavigate } from "react-router-dom";

import { useState } from "react";

const Registro = () => {

    const navigate = useNavigate();

    // ESTADOS

    const [nombre, setNombre] = useState("");

    const [ocupacion, setOcupacion] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [mensaje, setMensaje] = useState("");

    // REGISTRAR USUARIO

    const registrarUsuario = async (e) => {

        e.preventDefault();

        try{

            const respuesta = await fetch(
                "http://localhost:3000/registro",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        nombre,
                        ocupacion,
                        email,
                        password
                    })
                }
            );

            const data = await respuesta.json();

            // ERROR

            if(!respuesta.ok){

                setMensaje(data.mensaje);

                return;
            }

            // EXITO

            setMensaje("Usuario registrado correctamente");

            // LIMPIAR INPUTS

            setNombre("");
            setOcupacion("");
            setEmail("");
            setPassword("");

            // REDIRIGIR AL LOGIN

            setTimeout(() => {

                navigate("/");

            }, 1500);

        }catch(error){

            console.log(error);

            setMensaje("Error conectando al servidor");
        }
    };

    return (

        <div className="contenedor">

            <div className="loginbox">

                <h1>Registro</h1>

                <form onSubmit={registrarUsuario}>

                    <input
                        type="text"
                        placeholder="Nombre"

                        value={nombre}

                        onChange={(e) =>
                            setNombre(e.target.value)
                        }
                    />

                    <input
                        type="text"
                        placeholder="Ocupación"

                        value={ocupacion}

                        onChange={(e) =>
                            setOcupacion(e.target.value)
                        }
                    />

                    <input
                        type="email"
                        placeholder="Correo"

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
                        Registrar
                    </button>

                </form>

                {mensaje && (
                    <p className="mensaje">
                        {mensaje}
                    </p>
                )}

                <Link
                    to="/"
                    className="login"
                >
                    Ingresar
                </Link>

            </div>

        </div>
    );
};

export default Registro;