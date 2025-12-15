/**
 * Archivo principal o end-point.
 * Administra el servidor de la app con sus respectivas rutas.
 */

/* Importaciones. */
import express from 'express'; // Librería para manipular servidores.
import dotenv from 'dotenv'; // Librería que permite el acceso a las variables del entorno.
import cors from 'cors'; // Librería para gestionar el acceso al servidor.
import rDiscos from './src/routes/rDisc.js'; // Importa las rutas para realizar un CRUD de discos.
import rAuth from './src/routes/rAuth.js'; // Importa la ruta para loguear un usuario.

/* Inicializaciones */
const server = express(); // Instancia un servidor.

/* Configuraciones */
dotenv.config(); // Invoca a las variables del entorno.
const PORT = process.env.PORT || 3005; // Configura el puerto a utilizar.

//Configura los parámetros de configuración de cors en un objeto.
const corsConfig= {
    origin: [`http://localhost:${PORT}`],
    methods: ['GET', 'PUT', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Length'],
    credentials: true,
    maxAge: 600,
    optionsSuccessStatus: 204
};

/* Middleware */
server.use(cors(corsConfig)); // Implementa el cors con su configuración.
server.use(express.urlencoded({extended: false})); // Trata datos enviados desde un HTML.
server.use(express.json()); // Trata datos enviados como JSON.


/* Rutas */
// Trata la URL del usuario.
server.use('/api', rAuth);
//server.use(authentication);

// Trata las diferentes URL para realizar un CRUD.
server.use('/api', rDiscos);

// Trata las URLs incorrectas.
server.use((req, res, next) => {
    res.status(404).send('Ups. Recurso no encontrado o ruta invalida.');
});

/* Iniciar servidor. */
server.listen(PORT, ()=>{console.log(`Servidor corriendo en el puerto ${PORT}`)}); // Corre el servidor y ejecuta un mensaje por consola.