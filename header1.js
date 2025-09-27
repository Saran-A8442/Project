import React, { createContext, useState, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./header1";
import Store from "./store";
import Ipad from "./ipad";

const Home = lazy(() => import("./loadlazy/Home"));
const About = lazy(() => import("./loadlazy/about"));
const Contact = lazy(() => import("./loadlazy/contact"));
export const UserContext = createContext();



function App() {




    const[userName,setUserName]=useState({
        col1 :"store",
        col2:"ipad",
        theme:1,
    });




  return (<>
<UserContext.Provider value={userName}>

   {/*<ChildA/>*/}
   {/* <ChildB/>*/}
    {/*<button onClick={() => setUserName(prev => ({*/}
    {/*    ...prev,*/}
    {/*    theme: !prev.theme   */}
    {/*}))}>*/}
    {/*    Change*/}
    {/*</button>*/}

    {/*<button onClick={()=> setUserName(prev=>({*/}
    {/*    ...userName,*/}
    {/*    theme:!prev.theme*/}
    {/*}))}>Change</button>*/}

    <Header/>

    <Suspense fallback={<h3>Loading Page...</h3>}>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/store" element={<Store />} />
            <Route path="/ipad" element={<Ipad />} />
        </Routes>
    </Suspense>
<Store/>

</UserContext.Provider>



      </>
  );
}

export default App;

import './Header.css'
import { useContext } from "react";
import { UserContext } from './App';
import { Link, useNavigate } from "react-router-dom";

export const Header = () => {
    const bat = useContext(UserContext);
    const navigate = useNavigate();

    return (
        <>
            <div className="Header">
                <nav className="menuHeader">
                    <ul className="ulHeader">
                        <Link to="/">
                            <li>
                                <img
                                    src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png"
                                    alt="apple logo" width="30" height="20"
                                />
                            </li>
                        </Link>
                        <Link to="/store"><li>{bat.col1}</li></Link>
                        <Link to="/ipad"><li>{bat.col2}</li></Link>
                        <li>iPhone</li>
                        <li>Watch</li>
                        <li>Vision</li>
                        <li>Airpods</li>
                        <li>TV & Home</li>
                        <li>Entertainment</li>
                        <li>Accessories</li>
                        <li>Support</li>
                    </ul>
                </nav>
            </div>

            {/* Example navigate button */}
            <button onClick={() => navigate("/about")}>Go to About</button>
        </>
    );
};
jzt-zhyu-sbf