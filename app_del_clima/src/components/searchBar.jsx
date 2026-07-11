import { useState } from "react";

const SearchBar = ({ onSearch }) =>{

    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
        onSearch(inputValue.trim());
        }
    };

    return(
        <form className="search-Bar" onSubmit={handleSubmit}> 

            <input id="search-input" type="text" placeholder="Quebec"  
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}/>
            <input type="submit" value={"Buscar"}/>
        </form>
    );
}

export default SearchBar;