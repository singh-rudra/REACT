import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

/*
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
  */


// <--------- Customise : &  we can also declare a function in main.jsx  ---------->
function MyApp(){
  return(
    <>
    <h1>Custom App</h1>
    </>
  )
}

const anotherElement =(
  <a href="https://google.com" target='_blank'>visit google</a>
)

const anotherUser = "R P SINGH"
const def="def"
const abc="abc"

//for using React.createElement() we have to import React from "react" & it automatically injected by babel transform
// syntax : must follow , else it can't work

const reactElement = React.createElement(
  'a', // tag

  {href:"http://google.com"}, //Object , {attribute : value , if we give any paragraph 'p' we give also empty} 
  
  "click me to visit google ", // text
  
  //sara tree ban jata hai phir varible enjection aata hai
  anotherUser, // varible (varibles will add just after the text) & it is also evaluted expression
  def,
  "hello : ",abc // it give : ......hello : abc
)

/*createRoot(document.getElementById('root')).render(
  <StrictMode>
    {reactElement}
    <br></br>
    {anotherElement}

    <MyApp />

    <App />
  </StrictMode>,
)
*/


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// we can only create one createRoot but if we create multiplt createRoot last one override all.
// createRoot() method => behind. the scene it creates DOM like structure
// jsx = java script ka andar html mix hai.
