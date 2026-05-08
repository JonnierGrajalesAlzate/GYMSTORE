import { useEffect, useState } from "react";

import Navbar from "../components/IU/Navbar";
import Footer from "../components/IU/Footer";
import CardProducto from "../components/IU/CardProducto";

import "../styles/Inicio.css";

const Inicio = () => {

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        fetch("http://localhost:3000/productos")
            .then(res => res.json())
            .then(data => setProductos(data));

    }, []);

    return (
        <>
            <Navbar />

            <div className="cards-container">

                {productos.map((producto) => (

                    <CardProducto
                        key={producto.id}
                        imagen={producto.imagen}
                        nombre={producto.nombre}
                        precio={producto.precio}
                        descripcion={producto.descripcion}
                    />

                ))}

            </div>

            <Footer />
        </>
    );
};

export default Inicio;