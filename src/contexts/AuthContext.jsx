import { createContext, useState } from "react";

const AuthContext = createContext()


const AuthProvider = ({ children }) => {

    const [user, setUser] = useState({ name: undefined, email: undefined})


    const login = (event) => {
        event.preventDefault()

        console.log("Resolver login de usuario");

        // Una vez que resolvimos el login de usuario

        setUser({
            name: "Adrian",
            email: "asd@asd.com"
        })
    }

    const otraFuncion = () => {}

    return(

        <AuthContext.Provider value={ { user, login, otraFuncion } }>
            {children}
        </AuthContext.Provider>

    )

}

export { AuthContext, AuthProvider }