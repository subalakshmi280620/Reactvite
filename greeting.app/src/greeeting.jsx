import React from "react";

function Greetingmsg({name}){
const style= {
 backgroundColor:"lightblue",
 borderradius:"8px",
 color:"darkgreen",
 textAlign:"center",
 fontsize:"40px"
};

return <div style={style}>Hello, {name}!</div>;
}
export default Greetingmsg;
