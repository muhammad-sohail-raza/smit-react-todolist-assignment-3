import { useState } from "react";
import "./App.css";
function App() {
  const [count, setcount] = useState(0);

  function increement() {
    setcount(count + 1);
  }

  function decreement() {
    if (count > 0) {
      setcount(count - 1);
    }
  }

  function reset() {
    setcount(0);
  }

  return (
    <>
      <div className="counter-container">
        <h1 className="counter-title">My Counter</h1>

        <div className="counter-display">
          <h1 className="count">{count}</h1>
        </div>
        <div className="counter-buttons">
          <button className="minus-btn" onClick={decreement}>-</button>
          <button className="plus-btn" onClick={increement}>+</button>
          <button className="reset-btn" onClick={reset}>Reset</button>
        </div>
      </div>
    </>
  );
}

export default App;
