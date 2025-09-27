import React, { useState } from "react";

function SimpleLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const validateEmail = (email) => {
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters/digits");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password does not match");
      return;
    }

    console.log("Login successful:", { email, password });
    setIsLoggedIn(true);
    alert("Login successful!");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError("");
    alert("Logout Successful!");
  };

  return (
    <div style={{ padding: '20px', maxWidth: '300px', margin: '0 auto' }}>
      {/* Small Login Status Box */}
      <div style={{
        padding: '10px',
        marginBottom: '15px',
        borderRadius: '5px',
        textAlign: 'center',
        fontSize: '14px',
        fontWeight: 'bold',
        border: '1px solid',
        backgroundColor: isLoggedIn ? '#e8f5e8' : '#fff3cd',
        borderColor: isLoggedIn ? '#d4edda' : '#ffeaa7',
        color: isLoggedIn ? '#155724' : '#856404'
      }}>
        {isLoggedIn ? "Welcome, you're logged in! ✅" : "Sorry, you're logged out ❌"}
      </div>

      {!isLoggedIn ? (
        <form onSubmit={handleSubmit}>
          <h2>Login Form</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Enter Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Enter 6 char/digits Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          {error && (
            <p style={{ color: 'red', fontSize: '14px', margin: '10px 0' }}>
              {error}
            </p>
          )}

          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </form>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p>You are successfully logged in!</p>
          <button 
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default SimpleLogin;