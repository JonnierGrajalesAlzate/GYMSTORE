import { Link } from "react-router-dom";
import "../../styles/Navbar.css"
const Navbar = () => {
    return (
        <nav className="navbar">

            <div className="logo">
                JGIMNASIO
            </div>

            <ul className="nav-links">

                <li>
                    <Link to="/">Login</Link>
                </li>

                <li>
                    <Link to="/registro">Registro</Link>
                </li>

                <li>
                    <Link to="/inicio">Inicio</Link>
                </li>

            </ul>

        </nav>
    );
};

export default Navbar;