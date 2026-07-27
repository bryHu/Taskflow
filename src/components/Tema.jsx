import { FaMoon, FaSun } from "react-icons/fa";

function Tema({modoOscuro,cambiarTema}){

    return(

        <button

            className="btn btn-dark rounded-pill"

            onClick={cambiarTema}

        >

            {

                modoOscuro?

                <>

                    <FaSun className="me-2"/>

                    Claro

                </>

                :

                <>

                    <FaMoon className="me-2"/>

                    Oscuro

                </>

            }

        </button>

    );

}

export default Tema;