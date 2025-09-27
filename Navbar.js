import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';

const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <nav>
      {user.isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={() => login('Alice')}>Login</button>
      )}
    </nav>
  );
};

export default Navbar;
