// ProfileCard.jsx
import React from "react";
import "./profileCard.css";

function ProfileCard({ name, age, location }) {
    // Inline CSS
    const cardStyle = {
        backgroundColor: "#e8f4ff",
        padding: "20px",
        borderRadius: "12px",
        width: "280px",
        margin: "20px auto",
        textAlign: "center",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)"
    };

    return (
        <div style={cardStyle} className="profile-card">
            <h2 className="profile-name">Name: {name}</h2>
            <p className="profile-age">Age: {age}</p>
            <p className="profile-location">Location: {location}</p>
        </div>
    );
}

export default ProfileCard;
