// Import useState hook from React
import { useState } from "react";

// Import CSS file
import "./App.css";

function App() {
  // useState is used to store the counter value
  // count = current value, setCount = function to update value
  const [count, setCount] = useState(0);

  // Function to increase count
  const increment = () => {
    setCount(count + 1); // increases by 1
  };

  // Function to decrease count
  // const decrement = () => {
  //   setCount(count - 1); // decreases by 1
  // };

  const decrement = () => {
  if (count > 0) {
    setCount(count - 1);
  }
};
  

  // Function to reset count
  const reset = () => {
    setCount(0); // reset to 0
  };

  return (
    // Main container
    <div className="container">

      {/* Card UI */}
      <div className="card">

        {/* Title */}
         <h1>
        Counter App M
        </h1>

        {/* Display count value */}
        <h2>{count}</h2>

        {/* Buttons section */}
        <div className="buttons">

          {/* Decrement Button */}
          <button className="btn red" onClick={decrement}>
            -
          </button>

          {/* Increment Button */}
          <button className="btn green" onClick={increment}>
            +
          </button>

        </div>

        {/* Reset Button */}
        <button className="btn reset" onClick={reset}>
          Reset
        </button>

      </div>
    </div>
  );
}

// Export component
export default App;