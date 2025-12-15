/**
 * Configuración de rutas de la API.
 * Cada consulta o request apunta a un controlador.
 */

import express from 'express'; // Importa la librería para manipular servidores.
import * as controller from '../controllers/cDisc.js'; // Importa todas las funciones del controlador.
import {authentication } from '../middleware/authentication.js';

const routes = express.Router(); // Crea una instancia de router.

// Define las rutas con sus respectivos controladores.
routes.get('/discos', controller.obtenerDiscos); // Obtiene una lista de discos.
routes.get('/discos/:id', controller.obtenerDisco); // Obtiene un disco determinado.
routes.post('/discos/crear', authentication, controller.agregarDisco); // Almacena un disco en la BD.
routes.delete('/discos/:id', authentication, controller.eliminarDisco); // Borra un disco de la BD.
routes.put('/discos/:id', authentication, controller.editarDisco); // Edita los datos de un disco.

export default routes;