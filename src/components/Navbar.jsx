import { useNavigate } from "react-router-dom"

export default function Navbar({user}) {
    const navigation = useNavigate();
    const isLoggedIn=!!user;

    const isAdmin = user?.role === 1;
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid d-flex justify-content-between">
                    <a className="navbar-brand" href="#">Szavazas</a>                       
                    <div class="d-flex">
                        <Link to='/' className="px-3 text-decoration-none py-1 text-dark">Szavazas</Link>
                        <Link to='/' className="px-3 text-decoration-none py-1 text-dark">Kepeim</Link>
                        <Link to='/' className="px-3 text-decoration-none py-1 text-dark">Fiokom</Link>
                        <Link to='/' className="px-3 text-decoration-none py-1 text-dark">Admin Panel</Link>
                        {
                            isAdmin ? (<Link to='/' className="px-3 text-decoration-none py-1 text-dark">Admin Panel</Link>)
                                    : (<div></div>)
                        }
                        <div className="mx-3">
                            {
                                isLoggedIn ? (<Button content={"Kijelentkezes"} color={'dark'} onClick={()=>{}}></Button>) 
                                            : (<Button content={"Bejelntkezes"} color={'dark'} onClick={()=>navigation("/login")}></Button>)
                            }
                        </div>                                           
                    </div>
                </div>
            </nav>
        </div>
    )
}