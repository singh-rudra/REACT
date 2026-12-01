import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed,setnumberAllowed] = useState(false)
  const [characterAllowed,setcharacterAllowed]=useState(false)
  const [passward,setpassward]=useState("")

  // useRef HOOK : kisi bhi chiz ka reference lena hoto useRef ka use hota hai.
  const passwordRef = useRef(null) // it give reference and we do manupulation ,  in parameter we pass default value
  
  const copyPassward= useCallback(()=>{
    passwordRef.current?.select() // it show the password was select.
    window.navigator.clipboard.writeText(passward) //copying the password
    alert("password copied !") // it give popup
  },[passward])

  //useCallback HOOK : it is a react hook that lets you catch a function defination between re-render.
  //its first parameter is function & 2nd parameter is array of dependencies.
  // its responsible for : Remember a function so React can reuse it.,memorise & optimise the function (when some changes occur in dependencies).
  // first import useCallback.

  const passwardGenerator =useCallback(()=>{
    let pass =""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(characterAllowed) str+="!@#$%^&*_-+=~"
    for(let i=1;i<=length;i++){
      let char=str[Math.floor(Math.random()*str.length)+1]
      pass+=char
    }
    setpassward(pass)

  },[length,numberAllowed,characterAllowed,setpassward])

  //useEffect : Run some code (function) when something changes in dependencies. 
  //its first parameter is function & 2nd parameter is array of dependencies.
  // first import useEffect.
  useEffect(()=>{
    passwardGenerator()
  },[length,numberAllowed,characterAllowed,passwardGenerator])
  
  // readOnly : no one able to write
  return (
   <>
  <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 text-orange-500 bg-gray-800'>

    <h1 className='text-white text-center mb-4'>
      Password Generator
    </h1>

    <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
      <input
        type="text"
        value={passward}
        className='outline-none w-full py-1 px-3 min-w-0'
        placeholder='password'
        readOnly
        ref={passwordRef}
      />
      <button onClick={copyPassward}
      className='bg-blue-700 text-white px-3 py-0.5 shirink-0'>copy</button>
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className='flex flex-wrap item-center gap-x-1'>
      <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e)=>{setLength(e.target.value)}}/>
      <label >length : {length}</label>
    </div>
    <div className='flex item-centre gap-x-1'>
      <input type="checkbox"
      defaultChecked={numberAllowed}
      id="numberInput"
      onChange={()=>{
        setnumberAllowed(prev=>!prev)
      }}
       />
       <label>Number</label>
        <input type="checkbox"
      defaultChecked={characterAllowed}
      id="characterInput"
      onChange={()=>{
        setcharacterAllowed(prev=>!prev)
      }}
       />
       <label>Character</label>
    </div>
    </div>
    
  </div>
</>
  )
}

export default App
