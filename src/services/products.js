import { addDoc, collection, getDocs } from 'firebase/firestore'
import { utils } from '../utils'

const getAll = async () => {

    try {
        const querySnapshot = await getDocs(collection(utils.db, 'products'))

        const products = querySnapshot.docs.map(doc => ({
            id: doc.id,   // opcional, si querés el id del documento
            ...doc.data()
        }))

        return products
    } catch(error) {
        console.log(error)
    }

}

const add = async (newProduct) => {
    console.log(newProduct);
    
    try {
        const docRef = await addDoc(collection(utils.db, "products"), newProduct)
    } catch (error) {
        console.error("Error al agregar documento:", error)
    }
}

const update = (product) => {

}

const remove = (id) => {

}

const getById = (id) => {

}

export const products = { getAll, add, update, remove, getById }
