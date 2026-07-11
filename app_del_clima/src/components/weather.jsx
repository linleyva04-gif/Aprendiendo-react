import { useEffect, useState } from "react";

const API_KEY = process.env.REACT_APP_API_KEY; //uso de la API OpenWeather

const Weather = ({ searchTerm }) => {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    

    useEffect(() => {
        if (!searchTerm) return;
        const obtenerClima = async () => {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchTerm}&units=metric&lang=es&appid=${API_KEY}`;

            console.log("url: ", url);

            const respuesta = await fetch(url);
            console.log("respuesta: ", respuesta);

            if (!respuesta.ok) {
                throw new Error("Error al buscar los datos de la ciudad ingresada");
            }

            const datos = await respuesta.json(); 
            setData(datos); //almacenar los datos de la api


        } catch (err) {
            setError(err.message); //mostrar error en caso de que suceda
        }
    };

    obtenerClima();
    }, [searchTerm]);

   
    //Cambiar el fondo dependiendo de las condiciones del clima
    useEffect(() => {
        if (!data) return;
        const descripcion = data.weather[0].description || "";
        const esDeDia = data.weather[0].icon?.includes("d");
        const nubosidad = data.clouds.all;

        let color;

        if (descripcion.includes("lluvia") || descripcion.includes("tormenta")) {
        color = "#4a5568";
        } else if (descripcion.includes("nieve")) {
        color = "#e2e8f0";
        } else if (nubosidad > 70) {
        color = "#a0aec0";
        } else if (esDeDia) {
        color = "#ffd792";
        } else {
        color = "#0a1b3e";

        }

        document.body.style.background = `linear-gradient(to bottom, white, ${color})`;
        document.body.style.transition = "background 0.8s ease";
    }, [data]);

    //cambiar color de los textos
    useEffect(() => {
        if (!data) return;
        const descripcion = data.weather[0].description || "";
        const esDeDia = data.weather[0].icon?.includes("d");
        const nubosidad = data.clouds.all;

        let colorTexto;

        if (descripcion.includes("lluvia") || descripcion.includes("tormenta")) {
            colorTexto = "#000"; 
        } else if (descripcion.includes("nieve")) {
            colorTexto = "#2d3748"; 
        } else if (nubosidad > 70) {
            colorTexto = "#1a202c";
        } else if (esDeDia) {
            colorTexto = "#311800"; 
        } else {
            colorTexto = "#000";
        }

        document.body.style.color = colorTexto;

    }, [data]);

    const obtenerImagen = (descripcion, esDeDia) => {
        const d = descripcion.toLowerCase();
        if (d.includes("lluvia")) return "/imagenes/rain.gif";
        if (d.includes("nieve")) return "/imagenes/nieve.png";
        if (d.includes("nubes") || d.includes("nublado")) return "/imagenes/cloud.gif";
        if (d.includes("despejado")) return esDeDia? "/imagenes/Sun.gif": "/imagenes/moon.gif";
        if (d.includes("cielo claro")) return esDeDia? "/imagenes/Sun.gif": "/imagenes/moon.gif";


        return "/imagenes/default.png";
    };
    
    if(!searchTerm)
    {
        return <p>Escribe una ciudad para ver el clima</p>;
    }

    if (!data) {
        return <p>Cargando {searchTerm}...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

     const clima = {
        temperatura: data.main.temp,
        descripcion: data.weather[0].description,
        esDeDia: data.weather[0].icon.includes("d"),
        nubosidad: data.clouds.all,
        humedad: data.main.humidity,
        viento: data.wind.speed,
    };

    return (

        <div className="main-layout">
            <div className="city-data">
                    <h2>{clima.temperatura}°C</h2>
                    <div className="description">
                        <h3>Clima: {clima.descripcion}</h3>
                        <h3>Nubosidad: {clima.nubosidad}%</h3>
                        <h3>Velocidad viento: {clima.viento}km/h</h3>
                    </div>

                        
                </div>

                <div className="animaciones">
                    <img src={obtenerImagen(clima.descripcion, clima.esDeDia)}
                        alt="Clima"
                        style={{ width: "500px", height: "500px" }}/>
                </div>

                
        </div>
           
    );
};

export default Weather;