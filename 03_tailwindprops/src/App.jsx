import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)
  let myObj ={username:"Rudra",
    are:20
  }
  let newArr=[1,2,3] 

  //passing the value : <Card userPrice="5,999" btnText="Add to Cart"/>
  // for passing object and array : obj={myObj} or arr={newArr} , varible is wrap in {}

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl '>Tailwind Test</h1>
      <Card userPrice="5,999" btnText="Add to Cart"/>
      <br></br>
      <Card userPrice="2,999" />
    </>
  )
}

export default App
