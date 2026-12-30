import { useState } from "react";
import Register from "./Register";
import Login from "./Login";

export default function App(){

  let [showRegister,setShowRegister] = useState(false);


  let handleRegister = () => {
    setShowRegister(true);
  }
  let handleLogin = () => {
    setShowRegister(false);
  }


  return(
    <>
      {showRegister ? (<Register onLoginClick = {handleLogin}></Register>):<Login onRegisterClick = {handleRegister}></Login>}
    </>
  )
}