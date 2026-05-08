// src/components/IU/Footer.jsx

import { Link } from "react-router-dom";
import "../../styles/Footer.css";

const Footer = () => {
    return (
        <footer className="footer">

            <div className="footer-top">

                <div className="footer-brand"> 

                    <p>
                        Plataforma moderna enfocada en diseño elegante,
                        rendimiento y experiencia premium.
                    </p>
                </div>

                <div className="footer-grid">

                    <div className="footer-column">
                        <h3>Explorar</h3>

                        <Link to="/">Login</Link>
                        <Link to="/registro">Registro</Link>
                        <Link to="/inicio">Inicio</Link>
                    </div>

                    <div className="footer-column">
                        <h3>Empresa</h3>

                        <a href="#">Nosotros</a>
                        <a href="#">Servicios</a>
                        <a href="#">Contacto</a>
                    </div>

                    <div className="footer-column">
                        <h3>Legal</h3>

                        <a href="#">Privacidad</a>
                        <a href="#">Términos</a>
                        <a href="#">Cookies</a>
                    </div>

                </div>

            </div>

            <div className="footer-line"></div>

            <div className="footer-bottom">

                <p>
                    © 2026 JGIMNASIO. Todos los derechos reservados.
                </p>

                <div className="footer-socials">

                    <a href="#">Instagram</a>
                    <a href="#">Github</a>
                    <a href="#">LinkedIn</a>

                </div>

            </div>

        </footer>
    );
};

export default Footer;