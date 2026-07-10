import { useState } from "react";
import "../styles/Login.css"
function Login(){
    const [username, setUsername]= useState("");
    const [password, setPassword]= useState("");
    function handleLogin(){
        if(username === "")
        {
            alert("Please enter username");
            return;
        }
        if(password === "")
        {
            alert("Please enter password");
            return;
        }
        alert(`Welcome ${username}`);
    }
    return (
        <div className="login-container">
             <div className="login-box">
            <h1>AI Business OS</h1>
            <p>Sign in to continue</p>

            <input type="text"
             placeholder="Username" 
             value={username}
              onChange={(e) => setUsername(e.target.value)}/>
            <br />
            <br />

            <input type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)} 
            />
            <br />
            <br />

            <button onClick={handleLogin}>Login</button>
            <h3>Welcome {username}</h3>
        </div>
        </div>
    );
}
export default Login;