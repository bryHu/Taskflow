import { FaClipboardList, FaCheckCircle, FaClock } from "react-icons/fa";

function Stats({ tareas }) {

    const total = tareas.length;

    const completadas = tareas.filter(
        tarea => tarea.completada
    ).length;

    const pendientes = total - completadas;

    return (

        <div className="row mb-4">

            <div className="col-md-4 mb-3">

                <div className="card stat-card total-card">

                    <div className="card-body text-center">

                        <FaClipboardList size={35} />

                        <h5 className="mt-3">
                            Total
                        </h5>

                        <h2>{total}</h2>

                    </div>

                </div>

            </div>

            <div className="col-md-4 mb-3">

                <div className="card stat-card success-card">

                    <div className="card-body text-center">

                        <FaCheckCircle size={35} />

                        <h5 className="mt-3">
                            Completadas
                        </h5>

                        <h2>{completadas}</h2>

                    </div>

                </div>

            </div>

            <div className="col-md-4 mb-3">

                <div className="card stat-card warning-card">

                    <div className="card-body text-center">

                        <FaClock size={35} />

                        <h5 className="mt-3">
                        Pendiente
                        </h5>

                        <h2>{pendientes}</h2>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Stats;