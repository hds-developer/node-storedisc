/**
 * Configuración de ruta de login de la API.
 */
import express from 'express'; // Importa la librería para manipular un servidor.

import { login } from '../controllers/cAuth.js'; // Importa la función para loguearse.

const routes = express.Router(); // Crea una instancia de Router.

// Define las rutas con sus respectivos controladores.
routes.post('/login', login); // Loguea al usuario.

export default routes;