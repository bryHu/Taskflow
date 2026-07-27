import { useEffect, useState } from "react";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

function FechaHora() {

    const [fechaHora,setFechaHora]=useState(new Date());

    useEffect(()=>{

        const intervalo=setInterval(()=>{

            setFechaHora(new Date());

        },1000);

        return ()=>clearInterval(intervalo);

    },[]);

    const fecha=fechaHora.toLocaleDateString("es-EC",{

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    });

    const hora=fechaHora.toLocaleTimeString("es-EC");

    return(

        <div className="d-flex justify-content-center gap-4 mb-4 fecha-hora">

            <div>

                <FaCalendarAlt className="me-2"/>

                {fecha}

            </div>

            <div>

                <FaClock className="me-2"/>

                {hora}

            </div>

        </div>

    );

}

export default FechaHora;