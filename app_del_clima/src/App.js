import './App.css';
import SearchBar from './components/searchBar'; 
import Weather from './components/weather';
import { useState } from 'react';

function App() {

  const [searchTerm, setSearchTerm]= useState("");

  //buscar la ciudad cuando se de click al boton de buscar
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

    return (
    <div className="App">
      
        <div className="top-section">

          <h1>App del clima</h1>
      
          <div className="search-container">
            <SearchBar onSearch={handleSearch}/>
          </div>

         
        </div>
          
            <Weather searchTerm={searchTerm}/>

    </div>
  );
}

export default App;
