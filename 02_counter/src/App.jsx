import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// UI Upedation controled by react.

function App() {

  // useState() // it is responsible for propogate the change in ui. it give two thing in array format 1st=dafultvalue,2nd=function(this fun is responsible to update first varible).
  let [counter,setCounter] = useState(0) // here 0 is default value & In parameter we pass any thing

  const addValue = ()=>{
    if(counter<20){
      setCounter(prevcounter => prevcounter+1)
    }  
      
    else
      alert("Value can't be greter than 20")
  }
  const decValue = ()=>{
    if(counter>0)
      setCounter(counter-1)
    else
      alert("Value can't be less than 0")
  }
  
  return (
    <>
      <h1>Hello Rudra Singh</h1>
      <h2>Counter value : {counter}</h2>
      <button 
      onClick={addValue}
      >Add value : {counter}</button>
      <br></br>
      <button
      onClick={decValue}
      >Remove value : {counter}</button>
      <br></br>
      <p>Foooter : {counter}</p>
    </>
  )
}

export default App
