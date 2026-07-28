import { useState } from "react";

//funcion para buscar
function PokemonSearch({ onSearch }) {
    const [nombre, setNombre] = useState(" ");

    const handleSubmit = (e) => {
        e.preventDefault()
        if(nombre.trim()) {
            onSearch(nombre.trim().toLowerCase());
        }
    }

    //componentes fisicos (html)
    return(
        <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text"
            placeholder="Ej. Pikachu" 
            value={nombre}
            onChange={((e) => setNombre(e.target.value))}
            className="flex-1 px-8 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"/>


            <button type="submit"
             className="px-5 py-2 rounded-full bg-yellow-400 text-gray-900 font-semibold text-sm hover:bg-yellow-300 transition shadow-md shadow-black/20">
                Buscar
            </button>

        </form>

    )
}


export default PokemonSearch;