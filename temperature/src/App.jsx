// App.jsx
import React from "react";
import TemperatureDisplay from "./TemperatureDisplay";

function App() {
  return (
    <div>
      <TemperatureDisplay temperature={32} />   { /* Hot */}
      <TemperatureDisplay temperature={10} />   { /* Cold */}
      <TemperatureDisplay temperature={22} />   { /* Normal */}
    </div>
  );
}

export default App;
