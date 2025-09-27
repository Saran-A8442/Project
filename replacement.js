import React from "react";
import  './Header.css';


export const Header = () => {
  return (
    <div className="Header">
      <img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" alt="apple logo" width="60" height="40"/>
      <nav className="menuHeader">
        <ul className="UlHeader">
            <li>Store</li>
            <li>Ipad</li>
            <li>Watch</li>
            <li>Vision </li>
            <li>Airpods</li>
            <li>TV AND HOME</li>
            <li>Entertainment </li>
            <li>Accessories</li>
            <li>Support</li>
        </ul>
      </nav>
     
    </div>
  );
};