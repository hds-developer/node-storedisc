/**
 * Definición de datos y conexión con base de datos.
 * Primero accede a los datos y luego los trata.
*/

import {db} from '../data/data.js'; // Importa la conexión con la base de datos.
import { doc, getDoc, getDocs, collection, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';

export const obtenerDisco = (id) => { // Obtiene un disco según el id.
    return (
        new Promise(async (res, rej) => {
            try {
                const docRef = doc(db, 'store-disc', id); // Crea la referencia al documento.
                const docSnap = await getDoc(docRef); // Obtiene una imagen del documento.

                if(docSnap.exists()){ // SI existe la imagen del documento.
                    res(docSnap.data()); // Retorna la información de la imagen del documento.
                }else{ // Si no existe la imagen del documento.
                    res({}); // Rechaza la petición, continua con el camino abitual.
                }
            } catch (e) {
                rej(e); // Rechaza con el error.
            }
        })
    );
};

export const obtenerDiscos = () => { // Obtiene todos los discos de la base de datos.
    return (
        new Promise(async (res, rej) => {
            try {
                const querySnapshot = await getDocs(collection(db, 'store-disc')); // Obtiene todos los documentos de la colección store-disc.
                const discos = [];
                querySnapshot.forEach((disco) => { // Recorre la lista del documento.
                    discos.push({...disco.data(), id: disco.id}); // Agrega todos los discos en el array discos.
                }); 
                res(discos); // Responde con todos los discos.
            } catch (e) { console.log('error del modelo: ', e);
                rej(e); // Rechaza con el error.
            }
        })
    );
};

export const agregarDisco = (disco) => { // Agrega un disco que se le pasa como un objeto.
    return (
        new Promise(async (res, rej) => {
            try {
                const docRef = await addDoc(collection(db, 'store-disc'), disco); // Obtiene una referencia al documento creado.
                res({...disco, id: docRef.id}); // Resuelve con los datos del nuevo coducmento.
            } catch (e) {
                rej(e); // Rechaza con el error.
            }
        })
    );
};

export const actualizarDisco = (id, disco) => { // Actualiza un disco según el id con los valores del objeto disco.
    return (
        new Promise(async (res, rej) => {
            try {
                await updateDoc(doc(db, 'store-disc', id), {...disco}); // Actualiza el documento.
                res({message: `El disco con id ${id} se actualizó correctamente.`}); // Resuelve con un mensaje confirmando la acción.
            } catch (e) { // Si ocurre un error.
                rej(e); // Rechaza la promesa retornando el error.
            }
        })
    );
};

export const eliminarDisco = (id) => { // Elimina un disco según el id.
    return (
        new Promise(async (res, rej) => {
            try {
                await (deleteDoc(doc(db, 'store-disc', id))); // Elimina el documento.
                res({message: `El disco con id ${id} se eliminó correctamente.`}); // Resuelve con un mensaje confirmando la acción.
            } catch (e) {
                rej(e); // Rechaza la petición enviando el error.
            }
        })
    );
};