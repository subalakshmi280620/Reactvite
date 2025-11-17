import React from "react";
import PersonalBio from "./personalBio";

function App() {
  return (
    <div>
      <h1>Personal Bio</h1>

      <PersonalBio
        name="Subalakshmi"
        age={22}
        bio="Now, I am a PythonFullstack Trainee in VTS."
      />
    </div>
  );
}

export default App;


