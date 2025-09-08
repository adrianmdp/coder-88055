import { useContext, useState } from "react"
import ComponenteA1 from "../../components/ComponenteA1"
import ComponenteB1 from "../../components/ComponenteB1"
import { AuthContext } from "../../contexts/AuthContext"

const UsoCallbacks = () => {

    const [datoDesdeComponenteA1, setDatoDesdeComponenteA1] = useState()

    const authContext = useContext(AuthContext)


    const handleShareValue = (dato) => {

        console.log("Este dato llega desde el componente A1: ", dato)

        setDatoDesdeComponenteA1(dato)

    }

    return (

        <>

            <ComponenteA1 name={authContext.name} address="Lorem Ipsum" shareValue={handleShareValue}  />
            <br />
            <ComponenteB1 datoCompartido={datoDesdeComponenteA1} />


        </>

    )

}

export default UsoCallbacks