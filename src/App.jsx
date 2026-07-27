import "./App.css";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";
import Buscador from "./components/Buscador";
import Tema from "./components/Tema";
import FechaHora from "./components/FechaHora";

import useLocalStorage from "./hooks/useLocalStorage";

function App() {

  // ==========================
  // ESTADOS
  // ==========================

  const [tarea, setTarea] = useState("");

  const [buscar, setBuscar] = useState("");

  const [modoOscuro, setModoOscuro] = useState(false);

  const [tareas, setTareas] = useLocalStorage("taskflow", []);

  // ==========================
  // AGREGAR TAREA
  // ==========================

  const agregarTarea = () => {

    if (tarea.trim() === "") return;

    const nueva = {

      id: Date.now(),

      texto: tarea,

      completada: false

    };

    setTareas([...tareas, nueva]);

    setTarea("");

  };

  // ==========================
  // COMPLETAR
  // ==========================

  const completarTarea = (id) => {

    setTareas(

      tareas.map((tarea) =>

        tarea.id === id

          ? { ...tarea, completada: !tarea.completada }

          : tarea

      )

    );

  };

  // ==========================
  // ELIMINAR
  // ==========================

  const eliminarTarea = (id) => {

    setTareas(

      tareas.filter(

        (tarea) => tarea.id !== id

      )

    );

  };

  // ==========================
  // FILTRAR BUSCADOR
  // ==========================

  const tareasFiltradas = tareas.filter((tarea) =>

    tarea.texto

      .toLowerCase()

      .includes(buscar.toLowerCase())

  );

  // ==========================
  // CAMBIAR TEMA
  // ==========================

  const cambiarTema = () => {

    setModoOscuro(!modoOscuro);

  };

  return (

    <div className={modoOscuro ? "dark-mode" : "light-mode"}>

      <div className="container py-5">

        <div className="d-flex justify-content-end mb-3">

          <Tema

            modoOscuro={modoOscuro}

            cambiarTema={cambiarTema}

          />

        </div>

        <Header />

        <FechaHora />

        <TaskForm

          tarea={tarea}

          setTarea={setTarea}

          agregarTarea={agregarTarea}

        />

        <Buscador

          buscar={buscar}

          setBuscar={setBuscar}

        />

        <Stats

          tareas={tareas}

        />

        <TaskList

          tareas={tareasFiltradas}

          completarTarea={completarTarea}

          eliminarTarea={eliminarTarea}

        />

        <Footer />

      </div>

    </div>

  );

}

export default App;