import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App(){
  const [isLoggedIn, setIsLoggedIn]= useState(false);

  if(isLoggedIn){
    return( <Dashboard  onLogout={() => setIsLoggedIn(false)}/>
  );
  }

  return (<Login onLogin={() => setIsLoggedIn(true)} />
);
}
export default App;