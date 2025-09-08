import { services } from "../../services"

const AddProduct = () => {

    const handleAddProduct = (event) => {
        event.preventDefault()

        services.products.add({
            name: "Samsung S25",
            stock: 20,
            price: 500,
            description: "Lorem Ipsum"
        })


    }

    return (
        <div>
            <h2>Agregar producto</h2>

            <form onSubmit={handleAddProduct}>
                <input type="text" name="name" />
                <button type="submit">Agregar</button>
            </form>
        </div>
    )

}

export default AddProduct