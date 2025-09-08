const Modal = ({ title, description, actionCancel, actionConfirm }) => {

    return(

        <div>
            <h2>{title}</h2>

            <p>{description}</p>

            <footer>
                <button onClick={actionCancel}>Cancelar</button>
                <button onClick={actionConfirm}>Aceptar</button>
            </footer>
        </div>

    )

}

export default Modal