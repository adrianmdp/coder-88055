import { useEffect, useState } from "react"

const ComponenteA1 = ({ name, address, shareValue }) => {

    const [value, setValue] = useState("Estado del componente A1")

    return (

        <>

            <h1>Componete A1</h1>

            <br />

            Nombre: {name}
            <br />
            Dirección: {address}
            <br />
            {value}
            <br />
            <button onClick={() => shareValue(value)}>Compartir dato</button>

        </>

    )

}

export default ComponenteA1