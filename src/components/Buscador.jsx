import { FaSearch } from "react-icons/fa";

function Buscador({

    buscar,

    setBuscar

}){

    return(

        <div className="mb-4">

            <div className="input-group">

                <span className="input-group-text">

                    <FaSearch/>

                </span>

                <input

                    type="text"

                    className="form-control"

                    placeholder="Buscar tarea..."

                    value={buscar}

                    onChange={(e)=>setBuscar(e.target.value)}

                />

            </div>

        </div>

    );

}

export default Buscador;