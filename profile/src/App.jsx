// App.jsx
import React from "react";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <ProfileCard 
        name="Subalakshmi"
        age={25}
        location="Tamil Nadu, India"
      />
    </div>
  );
}

export default App;
