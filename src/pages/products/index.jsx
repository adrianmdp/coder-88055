import { useEffect, useState } from 'react'
import { services } from '../../services'

const Products = () => {

    const [products, setProducts] = useState([])

    useEffect(() => {
        services.products.getAll()
            .then(data => setProducts(data))
    }, [])

    return (
        <div>
            <h2>Productos</h2>

            <table border={1}>
                <tbody>
                    {
                        products.map((prod) => (
                            <tr key={prod.id}>
                                <td>
                                    {prod.id}
                                </td>
                                <td>
                                    {prod.name}
                                </td>
                                <td>
                                    {prod.stock}
                                </td>
                                <td>
                                    {prod.price}
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>


        </div>
    )

}

export default Products