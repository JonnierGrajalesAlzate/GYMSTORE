import "../../styles/CardProducto.css";

const CardProducto = ({ imagen, nombre, precio, descripcion }) => {
    return (
        <div className="card-producto">

            <div className="card-imagen">
                <img src={imagen} alt={nombre} />
            </div>

            <div className="card-contenido">

                <h2>{nombre}</h2>

                <p className="descripcion">
                    {descripcion}
                </p>

                <div className="card-footer">

                    <span className="precio">
                        ${precio}
                    </span>

                    <button>
                        Comprar
                    </button>

                </div>

            </div>

        </div>
    );
};

export default CardProducto;