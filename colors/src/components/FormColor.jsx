import { useState } from "react";
import Values from 'values.js';

const FormColor = ( {setList} ) => {
    const [color, setColor] = useState("blue");

    const [error, setError] = useState(false);

    //funcion para que el fondo se modifique dependiendo del color ingresado
    //dos veces white para que la parte de arriba sea completamente blanca, solo por estetica
    function changeBackground(color) {
        document.body.style.background = `linear-gradient(to bottom, white 20%, ${color})`;
        document.body.style.transition = `backgroud 0.8s ease`;
    }

    const handleGenerator = e =>{
        changeBackground('purple');

        e.preventDefault();
        try{
            let colors = new Values(color).all(5);
            setList(colors);//agregar colores a la lista

            //cambiar el color del gradient
            changeBackground(color);
            setError(false);

           
        }catch(error){
            console.log(error);
            setError(true);
        }
        
    }

    //html
    return(
        <div className="paletColor"> 
            <h1>Hex Colors</h1>

            <form onSubmit={ handleGenerator }> 
                <input id="h1" type="text" placeholder="#fff" onChange={e => setColor(e.target.value)}/>
                 
                <input type="submit" value={"Generar"}/>
            </form>

            {error ? <p className="error">No existe ese color</p> : null}
        </div>

    );
}

export default FormColor;