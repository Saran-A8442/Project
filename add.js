import React from 'react';
import "./App.css";
import { createContext, useState } from "react";
import ChildA from "./childa"; 
import ChildB from './childb';  

export const UserContext = createContext();

function App() {
    const [userName, setUserName] = useState({
        col1: "store",
        col2: "ipad",
    });

    return (
        <>
            <UserContext.Provider value={userName}>
                <ChildA/>
                <ChildB/>
            </UserContext.Provider>
        </>
    );
}  
export default App;