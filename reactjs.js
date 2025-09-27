import { useState } from 'react';
import { useState } from 'react';
import addtion1 from './addtion1.css';
function SimpleForm() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Name: ${name}\nAge: ${age}\nPassword: ${password}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                USERNAME:
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className='inbox'
                />
            </div>

            <div>
                AGE:
                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    className='inbox'
                />
            </div>

            <div>
                PASSWORD
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className='inbox'
                />
            </div>

            <button type="submit" className='inbox'>Submit</button>
        </form>
    );
}

export default SimpleForm;