import { useState } from "react";
export default function Register({onLoginClick}){



    let [name,setName] = useState("");
    let [pass,setPass] = useState("");
    let [confirmPass,setConfirmPass] = useState("");
    let [email,setEmail] = useState("");

    let[nameError,setNameError] = useState("");
    let [passError,setPassError] = useState("");
    let [emailError,setEmailError] = useState("");

    let [isRegistered,setIsRegistered] = useState(false);

    let handlename = (e) => {
        setName(e.target.value);
    }

    let handleEmail = (e) => {
        setEmail(e.target.value);
    }

    let handlePass = (e) => {
        setPass(e.target.value);
    }

    let handleConfirmPass = (e) => {
        setConfirmPass(e.target.value);
    }

    let handleNewRegister = () => {
        setIsRegistered(false);
        setName("");
        setPass("");
        setConfirmPass("");
        setEmail("");
        setPassError("");
        setNameError("");
        setEmailError("");
    }

    let handleForm = (e) => {
        e.preventDefault();
        setPassError("");
        setNameError("");
        setEmailError("");
        if(name.trim() === ""){
            setNameError("name is empty");
            return;
        }

        if(email.trim() == ""){
            setEmailError("Email is empty");
            return;
        }

        if(pass.length == 0 || confirmPass.length == 0){
            setPassError("password is empty");
            return;
        }
        
        if(pass.length < 6 || confirmPass.length<6){
            setPassError("password should have atleast 6 characters");
            return;
        }

        if(pass != confirmPass){
            setPassError("both passwords are not same");
            return;
        }

        
        
        setIsRegistered(true);
    }


    return(
        <>{isRegistered ? (<h3>registered successfully <button onClick={handleNewRegister}>new Register</button></h3>):
                ( <div>
                        <form action="" onSubmit={handleForm}>
                            <input type="text" placeholder="enter name" value={name} onChange={handlename}/>&nbsp;
                            <input type="email" placeholder="enter email" value={email} onChange={handleEmail}/>&nbsp;
                            <input type="password" placeholder="enter password" value={pass} onChange={handlePass}/>&nbsp;
                            <input type="password" placeholder="conform password" value={confirmPass} onChange={handleConfirmPass}/>&nbsp;
                            {nameError && <p>{nameError}</p>}
                            {passError && <p>{passError}</p>}
                            <button>Register</button>
                        </form>
                    </div>
                )
            }
            <div>
                <button onClick={onLoginClick}>Back to login</button>
            </div>
        </>
    )
}