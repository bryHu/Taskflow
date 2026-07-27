import TaskItem from "./TaskItem";

function TaskList({
  tareas,
  completarTarea,
  eliminarTarea
}) {

  if (tareas.length === 0) {
    return (
      <div className="card shadow rounded-4 p-5 text-center">
        <h4>📋 Aún no tienes tareas</h4>
        <p className="text-secondary">
          Agrega tu primera tarea para comenzar.
        </p>
      </div>
    );
  }

  return (
    <>
      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          tarea={tarea}
          completarTarea={completarTarea}
          eliminarTarea={eliminarTarea}
        />
      ))}
    </>
  );
}

export default TaskList;