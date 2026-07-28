import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import PokemonSearch from './components/search-bar'
import PokemonCard from './components/card'


function App() {
  const [count, setCount] = useState(0)

  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");

// para usar await siempre necesitas que la funcion sea asincrona
  const buscarPokemon = async (nombre) => {
    console.log("buscando", {nombre})
    setError("");

    try{
      //url para conectar a la api
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
      if(!res.ok) throw new Error("Pokemon no encontrado"); //por si escriben algo que no existe
      
      const data = await res.json();

      setPokemon(data);
    }
    catch(err){
      setError(err.message);
    }

  }

return (
 <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-600 p-6">
    <h1 className="text-4xl font-bold text-center text-yellow-400 mb-3 drop-shadow-lg">
    Pokémon
    </h1>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-58 mx-auto items-start">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg shadow-black/30">
          <PokemonSearch onSearch={buscarPokemon} />

          {error && (
          <p className="text-red-400 text-center mt-4 bg-red-900/30 rounded-lg py-2 px-4">
          {error}
          </p>
          )}

          {!pokemon &&!error && (
          <div className="text-center text-slate-400 mt-8">
            <p className="text-lg">Busca un Pokémon para ver sus stats</p>
            <p className="text-sm mt-2">Ej: pikachu, charizard, mewtwo...</p>
          </div>
          )}

          {pokemon && (
            <div className="mt-6 space-y-3 text-white/80 text-sm">
              <h3 className="text-yellow-400 font-semibold text-base">Última búsqueda</h3>
              <p>Nombre: <span className="text-white capitalize">{pokemon.name}</span></p>
              <p>ID: <span className="text-white">#{pokemon.id}</span></p>
              <p>Altura: <span className="text-white">{pokemon.height / 10} m</span></p>
              <p>Peso: <span className="text-white">{pokemon.weight / 10} kg</span></p>
            </div>
            )}
        </div>
      <div>
        <PokemonCard pokemon={pokemon} />
      </div>
    </div>
  </div>
 )
}

export default App
