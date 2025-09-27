import './header.css';
import React from "react";
import { Routes, Route, useNavigate, Link } from "react-router-dom";
import Store from "./store";
import User from "./user"
const navigate = useNavigate();
const Head = () => {
    

    return (
        <>
            <nav className="Header">
                <ul className="ulHeader">
                    <li>
                        <img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" width={30} height={20} />
                    </li>
                    <li><Link to="/store">Store</Link></li>
                   <Link to="user/102"> <li>iPad</li></Link>
                    <li>iPhone</li>
                    <li>Watch</li>
                    <li>Vision</li>
                    <li>AirPods</li>
                    <li>TV & Home</li>
                    <li>Entertainment</li>
                    <li>Accessories</li>
                    <li>Support</li>
                </ul>
            </nav>

            <Routes>
                <Route path="/store/*" element={<Store />} />
                <Route path="/user/:id" element={<User />} />
            </Routes>

            <button onClick={() => navigate("/store")}>Navigate</button>
        </>
    );
};

export default Head;