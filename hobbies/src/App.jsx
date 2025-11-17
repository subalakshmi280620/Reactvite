// App.jsx
import React from "react";
import HobbiesList from "./hobbies";

function App() {
  const myHobbies = ["Reading", "Drawing", "Traveling", "Coding"];

  return (
    <div>
      <HobbiesList hobbies={myHobbies} />
    </div>
  );
}

export default App;

