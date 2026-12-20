import { useState } from "react";

function Greetings({ name, age }) {
  return <h1>Hello {name}, your age is {age}</h1>;
}

function App() {
  const [showGreeting, setShowGreeting] = useState(false);

  function toggleGreeting() {
    setShowGreeting((currentValue) => !currentValue);
  }

  return (
    <div>
      <button onClick={toggleGreeting}>
        {showGreeting ? "Hide greeting" : "Show greeting"}
      </button>

      {showGreeting && <Greetings name="Nashra" age={22} />}
    </div>
  );
}

export default App;