import { createContext, useState } from 'react';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: null });

  const login = (name) => {
    setUser({ isLoggedIn: true, name });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, name: null });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
