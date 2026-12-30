import { useState } from "react";

export default function Login({onRegisterClick}){

  let [email,setEmail] = useState("");
  let [password,setPassword] = useState("");
  let [emailError,setEmailError] = useState("");
  let [passwordError,setPasswordError] = useState("");
  const [isLogged,setIsLogged] = useState(false);

  let inputEmail = (e) => {
      setEmail(e.target.value);
  }
  let inputPassword = (e) => {
    setPassword(e.target.value);
  }

  let handleLogout = () => {
    setIsLogged(false);
    setEmail("");
    setPassword("");
  }


  let handleSubmit = (e) => {
    e.preventDefault();

    console.log(email);
    console.log(password);

      setEmailError("");
      setPasswordError("");
      if(email.trim() === ""){
        setEmailError("please enter your mail");
        return;
      }
       if(password.length == 0){
        setPasswordError("Password is empty");
        return;
      }
      if(password.length < 6){
        setPasswordError("your password need to have atlest six characters");
        return;
      }
      
      setIsLogged(true);

  }


  return(
    <>
      <div>
        {isLogged ? (<div>Welcome to the dashboard <button type="button" onClick={handleLogout}>logout</button></div>) : 
          (<form action="" onSubmit={handleSubmit}>
              <h1>Welcome Back</h1>
              <input type="email" placeholder="enter your mail " value={email} onChange={inputEmail}/> &nbsp;
              <input type="password" placeholder="Enter your password" value={password} onChange={inputPassword}/> &nbsp; 
              {emailError && <p>{emailError}</p>}
              {passwordError && <p>{passwordError}</p>}
              
              <button>Login</button>
              <p>Don't have an account? <button onClick={onRegisterClick} >Register</button></p>
          </form>)
        }

    </div>
    
    </>
  );
}