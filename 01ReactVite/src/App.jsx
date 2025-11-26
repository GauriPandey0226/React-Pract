import { useState } from "react";
import './App.css'

function App() {
   let [counter, setCount]= useState(10);
  
  const addvalue=() =>{
    if (counter<20)
    setCount(counter+1);
      }
    
      const removevalue=() =>{
        if(counter>0){
        setCount(counter-1);
          }
        }
  return (
    <>
     <h1>My First React Project</h1>
     <h2>Counter value: {counter}</h2>

     <button
      onClick={ addvalue}>Add value</button>
     <br />
     <br />
     <button
     onClick={removevalue}>Remove value</button>
    </>
  )
}


export default App