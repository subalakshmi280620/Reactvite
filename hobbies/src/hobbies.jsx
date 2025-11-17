
import React from "react";
import "./hobbies.css";

function HobbiesList({ hobbies }) {
    return (
        <div className="hobby-container">
            <h2>My Hobbies</h2>
            <ul className="hobby-list">
                {hobbies.map((hobby, index) => (
                    <li key={index} className="hobby-item">
                        {hobby}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default HobbiesList;
