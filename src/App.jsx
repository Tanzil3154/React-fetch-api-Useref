import React, { useRef } from 'react'

const App = () => {
let myData=useRef(null);
let mypData=useRef();
const fatchData= async()=>{
   let data= await fetch("https://jsonplaceholder.typicode.com/todos/1")
   myData.current= await data.json()

}
const showData=()=>{
mypData.current.innerText=JSON.stringify(myData.current)

}


  return (
    <div>
    <p ref={mypData}>  </p>
    <button onClick={fatchData}>fatchData</button>
    <button onClick={showData}>Shaowdata</button>



    </div>
  )
}

export default App
