import { useNavigate } from "react-router-dom";

const Button = ({ texto, ruta }) => {

    const navigate = useNavigate();

    return (
        <button onClick={() => navigate(ruta)}>
            {texto}
        </button>
    );
};

export default Button;