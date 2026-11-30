import { useState } from 'react';
import './App.css';
function App (){

const [count , setcount] = useState(0)

function increement () {
   setcount(count + 1) 

}

function decreement () {
  if(count <= 0){
    setcount(0) 
  }else{
    setcount(count - 1) 
  }
}

function reset () {
  setcount(0) 
}


return( 
<>

<div className='container'>
  <div className='head'><h1>{count}</h1></div>
  <div className='counter'>
  <button onClick = {decreement}>-</button>
  <button onClick={increement}>+</button>
  <button onClick={reset}>Reset</button>
  </div>
</div>

</>
)}

export default App 