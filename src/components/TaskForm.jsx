import { FaPlusCircle } from "react-icons/fa";

function TaskForm({
  tarea,
  setTarea,
  agregarTarea
}) {

  return (

    <div className="card shadow-lg border-0 rounded-4 p-4 mb-4">

      <div className="row g-3">

        <div className="col-md-9">

          <input

            type="text"

            className="form-control form-control-lg input-task"

            placeholder="Escribe una nueva tarea..."

            value={tarea}

            onChange={(e)=>setTarea(e.target.value)}

          />

        </div>

        <div className="col-md-3 d-grid">

          <button

            className="btn btn-primary btn-lg btn-add"

            onClick={agregarTarea}

          >

            <FaPlusCircle className="me-2"/>

            Añadir tarea

          </button>

        </div>

      </div>

    </div>

  );

}

export default TaskForm;