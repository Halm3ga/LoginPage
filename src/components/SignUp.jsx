import { useState } from "react";
import Styles from './signUpLayout.module.css'

function SignUp(){
    const [nameInput, setName] = useState("");
    const [emailInput, setEmail] = useState("");
    const [ageInput, setAge] = useState("");
    const [passInput, setPassword] = useState("");
    const [confirmInput, setConfirm] = useState("");
        function handleInputName(event){
            setName(event.target.value)
        }
        function handleInputEmail(event){
            setEmail(event.target.value)
        }
        function handleInputAge(event){ 
            setAge(event.target.value)
        }
        function handleInputPassword(event){
            setPassword(event.target.value)
        }
        function handleInputConfirm(event){
            setConfirm(event.target.value)
        }
        function errorHandle(){
            if(nameInput == "" || emailInput == "" || ageInput == "" || passInput == "" || confirmInput == ""){
                alert("Fill all forms please");
            }
            if(passInput != confirmInput){
                alert("Passwords do not match");
            }
            else{
                console.log("Name: "+nameInput);
                console.log("Email: "+emailInput);
                console.log("Age: "+ageInput);
                console.log("Password: "+passInput);
            }
        }

    return(
        <>
        <div className={Styles.signLayout}>
            <h1 className={Styles.hed}>Sign Up</h1>
            <label>Enter Name:<input type="text" onChange={handleInputName} className={Styles.input}></input></label>
            <label>Enter Email<input type="email" onChange={handleInputEmail} className={Styles.input}></input></label>
            <label>Enter age<input type="number" onChange={handleInputAge} className={Styles.input}></input></label>
            <label>Enter password<input type="password" onChange={handleInputPassword} className={Styles.input}></input></label>
            <label>Confirm password<input type="password" onChange={handleInputConfirm} className={Styles.input}></input></label>
            <button type="submit" onClick={errorHandle} className={Styles.submit}>Submit</button>
            </div>            
        </>
    );
}

export default SignUp