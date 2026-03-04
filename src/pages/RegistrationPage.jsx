import { useEffect, useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css'
import TextBox from "../components/TextBox"
import Button from "../components/Button"
import { regisztracio } from "../api";
import {Link, useNavigate } from "react-router-dom";



export default function RegistrationPage(){
    const navigation= useNavigate();
    const [email, setEmail]= useState("");
    const [felhasznalonev, setFelhasznalonev]= useState("");
    const [jelszo, setJelszo]= useState("");
    const [jelszo2, setJelszo2]= useState("");
    
    return (
        <div className="vh-100 d-flex justify-content-center align-items-center">
            <div style={{minWidth: 700}}>
                <div className="text-center fs-1 mb-5">Regisztráció</div>
                <TextBox title={"E-mail"} type={"email"} placeholder={"example@examle.com"} value={email} setValue={setEmail}/>
                <TextBox title={"Felhasznalonev"} type={"text"} placeholder={"Jhon doe"} value={felhasznalonev} setValue={setFelhasznalonev}/>
                <TextBox title={"jelszo"} type={"password"} placeholder={"*******"} value={jelszo} setValue={setJelszo}/>
                <TextBox title={"jelszo megerpsites"} type={"password"} placeholder={"*******"} value={jelszo2} setValue={setJelszo2}/>
                <div className="text-center mt-2">
                    <Button content={"Regisztracio"} color={"dark"} onClick={async ()=>{
                        if(!email || !felhasznalonev || !jelszo || !jelszo2){
                           return alert("hianyos bevitel adat(ok)") 
                        }
                        if(jelszo!==jelszo2){
                            return alert("A jelszavak nem egyeznek")
                        }
                        const res = await regisztracio(email, felhasznalonev, jelszo);
                        console.log(res.message)
                        alert(res.message)

                        if (res.result) {
                            navigation('/login')
                        }
                    }}/>
                    <div className="mt-3">
                    <Link to="/login" className="text-dark text-decoration-none">Van fiokom</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}