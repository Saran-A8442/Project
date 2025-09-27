import React, { useState } from "react";

function ToggleComponent() {
    const [toggle, setToggle] = useState(true);
    
    const handleCheckboxChange = (e) => {
        setToggle(e.target.checked);
    };
    
    return (
        <div>
            <h2>{toggle.toString()}</h2>
            
            {}
            <label>
                <input 
                    type="checkbox" 
                    checked={toggle}
                    onChange={handleCheckboxChange}
                />
                Toggle Switch
            </label>
            
            {}
            <button onClick={() => setToggle(!toggle)}>
                ON/OFF
            </button>
        </div>
    );
}

export default ToggleComponent;