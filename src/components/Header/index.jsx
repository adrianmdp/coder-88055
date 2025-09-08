import { useContext } from "react"
import { AuthContext } from "../../contexts/AuthContext"

const Header = () => {

    const authContext = useContext(AuthContext)   

    return (

        <header>
            <div>Logo</div>
            <nav>
                <ul>
                    <li>
                        <a href="">Home</a>
                    </li>
                    <li>
                        <a href="">Usuarios</a>
                    </li>
                    <li>
                        <a href="">Contacto</a>
                    </li>
                </ul>
            </nav>

            <div>
                {authContext.user.name 
                    ? `Hola ${authContext.user.name} (${authContext.user.email})`
                    : (
                        <form action="" onSubmit={authContext.login}>
                            <input type="text" placeholder="Ingresar usuario" />
                            <input type="password" placeholder="Ingresar contraseña" />
                            <button type="submit">Iniciar sesión</button>
                        </form>
                    )
                }
                
            </div>
        </header>

    )

}

export default Header