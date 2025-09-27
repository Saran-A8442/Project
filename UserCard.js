import React, { useContext } from 'react';
import { ThemeContext } from './App';

const UserCard = ({ name, email, age }) => {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <div className={`user-card ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="user-avatar">
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="user-info">
        <h3 className="user-name">Name:{name}</h3>
        <p className="user-email">Email:{email}</p>
        <p className="user-age">Age: {age}</p>
      </div>
    </div>
  );
};

export default UserCard;