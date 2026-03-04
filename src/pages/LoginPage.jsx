import { useEffect, useState } from "react"
import TextBox from "../components/TextBox";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { belepes } from "../api";





export default function LoginPage(){
    const navigation = useNavigate();
    const [usernameOrEmail, setUsernameOrEmail]=useState("");
    const [jelszo, setJelszoo]=useState(""); //
    return (
        <div className="vh-100 d-flex justify-content-center align-items-center">
            <div style={{minWidth: 700}}>
                <div className="text-center fs-1 mb-5">Bejelntkezés</div>
                <TextBox title={"E-mail vagy felhasznalónév"} type={"text"} placeholder={"example@examle.com vagy user123"} value={usernameOrEmail} setValue={setUsernameOrEmail}/>
                <TextBox title={"jelszo"} type={"password"} placeholder={"*******"} value={jelszo} setValue={setJelszoo}/>
                <div className="text-center mt-3">
                <Button content={"Belépés"} color={"dark"} onClick={async ()=>{
                       if(!usernameOrEmail || !jelszo){
                        alert("A felhasznaloné vagy email jelszópárps megadása kötelező")
                        return
                       }
                       const res= await belepes(usernameOrEmail,jelszo)
                       alert(res.message)
                       if (res.result) {
                           navigation('/')
                       }
                    }}/>
                </div>
                     <div className="mt-3 text-center">
                    <Link to="/home" className="text-dark text-decoration-none">Vissza a főoldalra</Link>
                    </div>
                    <div className="mt-3 text-center">
                    <Link to="/registration" className="text-dark text-decoration-none">Még nincs fiokom</Link>
                    </div>
                </div>
        </div>
    )
}