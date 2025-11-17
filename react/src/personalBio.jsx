// personalBio.jsx
import React from "react";
import "./personalBio.css";

function PersonalBio(props) {
  return (
    <div className="bio-container">
      <h2 className="bio-name">Name: {props.name}</h2>
      <p className="bio-age">Age: {props.age}</p>
      <p className="bio-about">{props.bio}</p>
    </div>
  );
}

export default PersonalBio;
