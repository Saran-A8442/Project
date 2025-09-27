import React, { useState } from "react";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [passcode, setPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e, action) => {
    e.preventDefault();
    let newErrors = {};

    const usernameRegex = /^.{3,}$/;
    const usernameAtChar = /@/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passcodeRegex = /^[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/;

    if (!username) {
      newErrors.username = "Username is required";
    } else if (!usernameRegex.test(username)) {
      newErrors.username = "Username must be more than 2 characters";
    } else if (!usernameAtChar.test(username)) {
      newErrors.username = "Username must contain @ character";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!passcode) {
      newErrors.passcode = "Passcode is required";
    } else if (passcode.length <= 8) {
      newErrors.passcode = "Passcode must be more than 8 characters";
    } else if (!passcodeRegex.test(passcode)) {
      newErrors.passcode = "Passcode can contain only numbers and special characters";
    }

    if (passcode !== confirmPasscode) {
      alert("Passcode does not match!");
      return;
    }

    if (!age) {
      newErrors.age = "Age is required";
    } else if (Number(age) <= 16) {
      newErrors.age = "Age must be above 16";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(`${action} Successful!`);
      console.log(`${action} with:`, { username, email, passcode, age });
    }
  };

  const inputStyle = {
    width: "300px",
    padding: "8px",
  };

  const errorStyle = {
    color: "red",
    fontSize: "14px",
    margin: "6px 0",
    textAlign: "center",
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px",
    gap: "20px",
  };

  return (
    <div style={containerStyle}>
      <h2>User Login / Registration</h2>
      <form style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        {errors.username && <p style={errorStyle}>{errors.username}</p>}

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        {errors.email && <p style={errorStyle}>{errors.email}</p>}

        <input
          type="password"
          placeholder="Passcode"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          style={inputStyle}
        />
        {errors.passcode && <p style={errorStyle}>{errors.passcode}</p>}

        <input
          type="password"
          placeholder="Confirm Passcode"
          value={confirmPasscode}
          onChange={(e) => setConfirmPasscode(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={inputStyle}
        />
        {errors.age && <p style={errorStyle}>{errors.age}</p>}

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <button onClick={(e) => handleSubmit(e, "Register")} type="button" style={{ padding: "8px 16px" }}>
            Register
          </button>
          <button onClick={(e) => handleSubmit(e, "Login")} type="button" style={{ padding: "8px 16px" }}>
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;