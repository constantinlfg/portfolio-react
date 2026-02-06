import React from "react";

function GridItem({ title, children }){
    return (
        <div className="group-item">
            <div>{title}</div>
            {children}
        </div>
    );
}

export default GridItem;