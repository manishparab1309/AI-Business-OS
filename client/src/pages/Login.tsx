import { useState } from "react";
import "../styles/Login.css";

type LoginProps={
    onLogin:() => void;
};
function Login({onLogin}: LoginProps){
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
        
        onLogin();
        
    }
    return (
        <div className="login-container">
             <div className="login-box">

            <h1>AI Business OS</h1>
            <p>Welcome Back! Sign in to continue</p>

            <input type="text"
             placeholder="Enter Username" 
             value={username}
              onChange={(e) => setUsername(e.target.value)}/>
            <br />
            <br />

            <input type="password"
            placeholder=" Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            />
            <br />
            <br />

            <button type="button" onClick={handleLogin}>Login</button>

           {username && <h3>Welcome, {username}</h3>}
        </div>
        </div>
    );
}
export default Login;