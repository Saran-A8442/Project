import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      {user.isLoggedIn ? (
        <h2 style={{ color: 'green' }}>Welcome, {user.name}!</h2>
      ) : (
        <h2 style={{ color: 'red' }}>Please log in</h2>
      )}
    </div>
  );
};

export default Dashboard;

