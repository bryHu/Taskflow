import { FaCheckCircle, FaTrashAlt, FaUndoAlt } from "react-icons/fa";

function TaskItem({ tarea, completarTarea, eliminarTarea }) {
  return (
    <div className="card shadow-sm border-0 rounded-4 mb-3 task-card">
      <div className="card-body d-flex justify-content-between align-items-center">

        <span
          className={tarea.completada ? "task-completed" : "task-pending"}
        >
          {tarea.texto}
        </span>

        <div>

          <button
            className="btn btn-success btn-sm me-2"
            onClick={() => completarTarea(tarea.id)}
          >
            {tarea.completada ? <FaUndoAlt /> : <FaCheckCircle />}
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => eliminarTarea(tarea.id)}
          >
            <FaTrashAlt />
          </button>

        </div>

      </div>
    </div>
  );
}

export default TaskItem;