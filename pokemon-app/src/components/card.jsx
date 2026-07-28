import { useState, useEffect } from "react";

function PokemonCard({ pokemon }) {
    if(!pokemon) return null;
     //animacion al cambiar de pokemon
    const [pokemonActual, setPokemonActual] = useState(pokemon);
    const [animandoPokemon, setAnimandoPokemon] = useState(false); //animacion para la transicion
    const [animandoSprite, setAnimandoSprite] = useState(false); //animacion para la transicion


    const tipos = pokemonActual.types.map((t) => t.type.name).join(" / ");

    const stats = pokemonActual.stats.map((s) => ({
        nombre: s.stat.name,
        valor: s.base_stat,
    }))

useEffect(() => {
    if (!pokemon) return;
    if (pokemon.id === pokemonActual.id) return;

    setAnimandoPokemon(true);

    const timer = setTimeout(() => {
        setPokemonActual(pokemon);

        requestAnimationFrame(() => {
            setAnimandoPokemon(false);
        });

    }, 300);

    return () => clearTimeout(timer);

}, [pokemon]);

    //cambiar entre shiny y normal
    const [shiny, setShiny] = useState(false);

    const cambiarSprite = () => {
        setAnimandoSprite(true);
        setTimeout(() => {
            setShiny(!shiny);
            setAnimandoSprite(false);
    }, 300); 
    };

    //almacen de colores de los pokemons
    const typeColors = {
        fire: "bg-red-500",
        water: "bg-blue-500",
        grass: "bg-green-500",
        electric: "bg-yellow-400",
        psychic: "bg-pink-500",
        ice: "bg-cyan-300",
        dragon: "bg-indigo-600",
        dark: "bg-gray-800",
        fairy: "bg-pink-300",
        normal: "bg-gray-400",
        fighting: "bg-orange-700",
        flying: "bg-sky-300",
        poison: "bg-purple-500",
        ground: "bg-amber-600",
        rock: "bg-yellow-700",
        bug: "bg-lime-500",
        ghost: "bg-purple-700",
        steel: "bg-slate-400",
    };

    const tipoPrincipal = pokemonActual.types[0].type.name;
    const colorFondo = typeColors[tipoPrincipal] || "bg-slate-800";

    return (
        <div className={`${colorFondo} rounded-2xl shadow-lg shadow-black/40 p-4 max-w-sm mx-auto text-white transition-all duration-300 ${
                animandoPokemon? "opacity-0 scale-95": "opacity-100 scale-100"}`}>           
            <img
                src={
                shiny
                ?pokemonActual.sprites.other ["official-artwork"].front_shiny
                : pokemonActual.sprites.other ["official-artwork"].front_default}
                alt={pokemonActual.name}
                className={`w-48 h-48 mx-auto drop-shadow-lg transition-opacity duration-300 ${
                animandoSprite? "opacity-0": "opacity-100"
                }`}
            />

            <h2 className="text-2xl font-bold text-center text-black-400 mt-2">
                {pokemonActual.name.toUpperCase()}
            </h2>

            <button 
                onClick={ cambiarSprite }
                className="block mx-auto mt-2 px-4 py-1 rounded-full bg-white/20 hover:bg-white/30 text-sm transition">
                    {shiny? "Normal": "Shiny"}
            </button>

            <p className="text-center text-slate-300 mt-1">
                <strong className="text-black-900">Tipo:</strong> {tipos}
            </p>

            <div className="mt-4 bg-black/20 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-center text-white mb-3">
                Stats base
                </h3>

                <ul className="space-y-2">
                {stats.map((s) => {
                    const porcentaje = Math.min((s.valor / 255) * 100, 100);

                    return(
                        <li key={s.nombre} className="flex justify-between items-center bg-black/10 rounded-lg px-3 py-1.5 text-sm">
                            <span className="text-white/80 capitalize w-28">
                                {s.nombre.replace("-", " ")}
                            </span>
                                <div className="flex-1 mx-3 bg-white/20 rounded-full h-2.5">
                                    <div
                                    className="bg-yellow-400 h-2.5 rounded-full transition-all duration-300"
                                    style={{ width: `${porcentaje}%` }}
                                    />
                                </div>
                            <span className="font-bold text-white w-8 text-right">{s.valor}</span>
                        </li>
                    )
                   
                })}
                </ul>
            </div>
        </div>
    );
}

export default PokemonCard;