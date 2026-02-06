import React from "react";
function Card({ title, children }){
    return (
        
        <div className="group" id={title}>
            <div className="group-title">{title}</div>
            {children}
        </div>
    );
}

export default Card;