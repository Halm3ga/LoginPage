import { useState } from "react";
import Styles from './LoginLayout.module.css'

function LoginPage(){
    const [uname, setUname] = useState("");
    const [pword, setPword] = useState("");

    function handleInputUname(event){
        setUname(event.target.value)
    }
    function handleInputPword(event){
        setPword(event.target.value)
    }
    function errorHandle(){
        if(uname == "" || pword == ""){
            alert("Enter all fields");
        }
    }
    return(

        <div className={Styles.loginLay}>
            <h1 className={Styles.hed}>Login</h1>
            <input type="text" placeholder="User name" className={Styles.Uname} onChange={handleInputUname}></input>
            <input type="password" placeholder="Password" className={Styles.Pword} onChange={handleInputPword}></input>
            <input type="submit" placeholder="Submit" className={Styles.submit} onClick={errorHandle}></input>
        </div>
    );
}

export default LoginPage