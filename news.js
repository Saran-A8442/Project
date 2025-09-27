import { React,useState } from 'react';

function JSForm(){
    const nameref=nameRef();
    const passref=passRef();
/*
    const [user, setUser] = useState('');
    function handleChangeUsername(e){
        console.log(e.target.value);
        setUser(e.target.value);
    }

    function handleChangePass(e){
        console.log(e.target.value);
    }
*/
    function submitaction(e){
        e.preventDefault();
        console.log("name" ,nameref.current.value);
        console.log("pass" ,passref.current.value);
    }

    return (
        <>
            <form onSubmit={submitaction}>
                USERNAME:
                <input 
                    type="text" 
                    name="username" 
                    ref={nameref}
                    required
                />
                <br />
                <br />
                PASSWORD:
                <input 
                    type="password" 
                    name="pass" 
                    ref={passref}
                    required
                />
                <br />
                <button type="submit">Submit</button>
            </form>
            <h1> Hi</h1>
        </>
    );
}

export default JSForm;