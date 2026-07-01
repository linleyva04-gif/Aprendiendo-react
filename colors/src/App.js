import Values from 'values.js' //importar libreria values que es de donde vienen los colores
import './App.css';
import FormColor from './components/FormColor'; //importar el form
import React, { useState } from 'react';
import DisplayColors from './components/DisplayColors';//importar lo faltante

function App() {

  //entre mayor se al numero menos colores seran mostrados
  //ya que se divide 100 entre el numero que escribimos y el resultado de la division es lo que se muestra de colores
  //cercanos al blanco y cercanos al negro
  //por ejemplo, si colocamos 25, 100/25 = 4, serian 4 colores cercanos al blanco y 4 colores cercanos al negro
  const [list, setList] = useState(new Values('purple').all(5))
  
  console.log(list);
  return (
    <div className="App">
      <FormColor setList={setList}/>
      <DisplayColors list={list}/>
    </div>
  );
}

export default App;
