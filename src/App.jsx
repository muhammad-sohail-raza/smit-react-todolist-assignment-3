import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function increement () {
    setCount(count + 1)
    
  }

  function decreement () {
    if(count <= 0){
      setCount(0)
    }else{
      setCount(count - 1)
    }
  }

  function reset () {
    setCount(0)
  }

  return (
    <>
     <div>
      <h2>{count}</h2>
      <button onClick = {increement}>+</button>
      <button onClick = {decreement}>-</button>
      <button onClick = {reset}>Reset</button>
     </div> 
    </>
  )
}

export default App
