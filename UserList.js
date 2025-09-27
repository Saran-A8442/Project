import React, { useContext } from 'react';
import UserCard from './UserCard';
import { ThemeContext } from './App';

const UserList = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const users = [
    { id: 1, name: 'Astra', email: 'astra@skct.edu.in', age: 28 },
    { id: 2, name: 'Ash', email: 'ash@skct.edu.in', age: 32 },
    { id: 3, name: 'Ashwin', email: 'asjwin@skct.edu.in', age: 25 },
    { id: 4, name: 'Usha', email: 'usha@skct.edu.in', age: 29 },
    { id: 5, name: 'Pranesh', email: 'pranesh@skct.edu.in', age: 35 }
  ];

  return (
    <div className="user-list">
      <div className="users-grid">
        {users.map(user => (
          <UserCard
            key={user.id}
            name={user.name}
            email={user.email}
            age={user.age}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;