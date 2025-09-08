import { addDoc, collection, getDocs } from 'firebase/firestore'
import { utils } from '../utils'

const getAll = async () => {
    try {
        const querySnapshot = await getDocs(collection(utils.db, 'users'))
        const users = querySnapshot.docs.map(doc => ({
            id: doc.id,   // opcional, si querés el id del documento
            ...doc.data()
        }))

        return users
    } catch (error) {
        console.error("Error al agregar documento:", error)
    }
}

const getById = async () => {

}

const add = async (newUser) => {
    try {
        const docRef = await addDoc(collection(utils.db, "users"), newUser)
        console.log("Documento agregado con ID:", docRef.id)
    } catch (error) {
        console.error("Error al agregar documento:", error)
    }
}

const update = async () => {

}

const remove = async () => {

}


export const users = { getAll, getById, add, update, remove }