/** 
 * Gestiona las diferentes solicitudas del cliente que le solicita a los diferentes end-points.
 * Interactua con la lógica de negocio generando respuestas.
*/

import * as service from '../services/sDisc.js'; // Importa todas las funciones de los servicios.

export const obtenerDiscos = async (req, res) => { // Obtiene todos los discos de la bd.
    try { // Intenta obtener todo los discos.
        const discos = await service.obtenerDiscos(); // Obtiene todos los dicos.
        res.status(200).json(discos); // Responde con los discos obtenidos.
    } catch (e) { // Si ocurre un error en una de las capas.
        res.sendStatus(500); // Responde con un error interno.
    }
};

export const obtenerDisco = async (req, res) => {
    try {
        const id = req.params.id; // Obtiene el id de la ruta.

        if(id){ // Si hay un id
            const disco = await service.obtenerDisco(id); // Obtiene un disco de la BD.

            if(disco){ //Si encuentra el disco.
                res.status(200).json(disco); // retorna el disco encontrado.
            }else { // Entonces no encuentra el disco.
                res.status(400).json({message: 'Disco no encontrado.'});
            }
        }else { // emtonces no hay datos.
            res.status(400).json({message: 'Ups. Ocurrio un error.'}); // Devuelve un error.
        }
    } catch (e) { // Si ocurre un error en una de las capas.
        res.sendStatus(500); // Responde con un error interno.
    }
};

export const agregarDisco = async (req, res) => {
    try { // Intenta agregar un disco a la BD.
        const disco = req.body; // Obtiene los datos del formulario.
        const discoNuevo = await service.agregarDisco(disco);
        res.status(200).json(discoNuevo); // Retorna el nuevo disco.
    } catch (e) { // Si ocurre un error en una de las capas.
        res.status(500).send(); // Responde con un error interno.
    }
};

export const eliminarDisco = async (req, res) => {
    try { // Intenta eliminar un disco de la BD.
        const id = req.params.id; // obtiene el id de la URL.

        if(id){ // Si existe el id.
            await service.eliminarDisco(id); // Elimina un disco.
            res.sendStatus(200); // Responde con una operación éxitosa.
        }else { // Entonces no existe el id.
            res.status(400).json({message: 'Ups. El disco no existe.'});
        }
    } catch (e) { // Si ocurre un error en una de las capas.
        res.sendStatus(500); // Responde con un error interno.
    }
};

export const editarDisco = async (req, res) => {
    try { // Intenta actualizar los datos de un disco.
        const id = req.params.id; // Obtiene el id de la URL.
        const disco = req.body; // Obtiene los datos del formulario.

        if(id && disco){ // Si se pasaron todos los datos.
            const nuevoDisco = await service.actualizarDisco(id, disco); // Actualiza los datos del disco.
            res.status(200).json(nuevoDisco); // Responde con un objeto con los datos nuevos.
        }else{ // entonces no se pasaron todos los datos.
            res.status(400).json({message: 'Al parecer no se pasaron todos los datos de forma correcta.'});
        }
    } catch (e) { // Si ocurre un error en una de las capas.
        res.sendStatus(500); // Responde con un error interno.
    }
};