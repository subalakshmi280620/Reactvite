// TemperatureDisplay.jsx
import React from "react";

function TemperatureDisplay({ temperature }) {
    let message = "";

    if (temperature > 30) {
        message = "Hot";
    } else if (temperature < 15) {
        message = "Cold";
    } else {
        message = "Normal";
    }

    const boxStyle = {
        width: "250px",
        padding: "20px",
        margin: "20px auto",
        textAlign: "center",
        border: "2px solid #ccc",
        borderRadius: "10px",
        fontFamily: "Arial",
        fontSize: "22px",
    };

    return (
        <div style={boxStyle}>
            <p>Temperature: {temperature}°C</p>
            <h3>Status: {message}</h3>
        </div>
    );
}

export default TemperatureDisplay;
