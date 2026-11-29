import Chai from "./chai"

/*
function App() {
  
  return (
    // fragment (<> </>), if you have to return more than one element then use.
    <> 
      <Chai />
      <h1>Hello</h1>
      <p>Rudra singh</p>
    </>
  )
}
*/

//  <------ more Knowledge ------>
function App() {
  const username = "Rudra Singh"
  // acessing varibles by {} , ex: {username} , & {username} => evaluted expression(final outcome).we can't write if,for,etc. only final output can be write.
  return (
    <> 
      <Chai />
      <h1>Hello {username}</h1> 
    </>
  )
}
// <---------- end  -------->

export default App
