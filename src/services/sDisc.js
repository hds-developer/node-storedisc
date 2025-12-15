/**
 * Lógica de negocio principal.
 * Encapsula la logica de negocio intermediando entre controlador y modelo o fuente de dato.
 */

import * as model from '../models/mDisc.js';

export const obtenerDiscos = () => {
    return (
        new Promise(async (res, rej) => {
            try { // Trata de obtener todos los discos de la bd.
                const discos = await model.obtenerDiscos(); // Obtiene todos los disco.
                res(discos); // Resuelve la promesa retornando la lista de discos.
            } catch (e) { // Si ocurre un error.
                rej(e); // Rechaza la promesa emitiendo el error.
            }
        })
    );
};

export const obtenerDisco = (id) => {
    return (
        new Promise(async (res, rej) => {
            try { //Intenta obtener un disco.
                const disco = await model.obtenerDisco(id); // Obtiene un disco según su id.
                res(disco); // Resuelve la promesa retornando un disco.
            } catch (e) { // Si ocurre un error.
                rej(e); // Rechaza la promesa emitiendo el error.
            }
        })
    );
}

export const agregarDisco = (disco) => {
    return (
        new Promise(async (res, rej) => {
            try { // Intenta almacenar un disco.
                const nuevoDisco = await model.agregarDisco(disco); // Agregar un disco a la bd.
                res(nuevoDisco); // Resuelve la promesa retornando el nuevo disco.
            } catch (e) { // Si ocurre un error.
                rej(e); // Rechaza la promesa emitiendo el error.
            }
        })
    );
};

export const eliminarDisco = (id) => {
    return (
        new Promise(async (res, rej) => {
            try { // Intenta eliminar un disco
                await model.eliminarDisco(id); // Elimina un disco de la bd.
                res(); // Resuelve la promesa.
            } catch (e) { // Si ocurre un error.
                rej(e); // Rechaza la promesa emitiendo el error.
            }
        })
    );
};

export const actualizarDisco = (id, disco) => {
    return (
        new Promise(async (res, rej) => {
            try { // Intenta editar un disco.
                const discoEditado = await model.actualizarDisco(id, disco); // Actualiza los datos del disco.
                res(discoEditado); // Resuelve la promesa emitiendo el disco editado.
            } catch (e) { // SI ocurre un error.
                rej(e); // Rechaza la promesa emitiendo el error.
            }
        })
    );
};