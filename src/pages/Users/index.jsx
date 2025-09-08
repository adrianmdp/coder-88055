import { useEffect, useState } from "react"
import { services } from "../../services"

const Users = () => {

    const [users, setUsers] = useState()

    useEffect(() => {
        services.users.getAll()
            .then(response => console.log(response))
            .then(data => console.log(data));
    }, [])

    if(!users) return <>Nada por aquí</>

    return (
        <></>


    )

}

export default Users