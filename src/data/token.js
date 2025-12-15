/** Testea el token. */

import jwt from 'jsonwebtoken'; // Importa la librería para manipular tokens.
import dotenv from 'dotenv'; // Importa la librería para manipular las variables de entorno.
dotenv.config(); // Invoca a las variables de entorno.

const claveSecreta = process.env.JWT_SECRET_KEY; // Obtiene la clave definida en el archivo .env.

export const generarToken = (usuario) => { // Genera un token.
    const datosUsuario = {id: usuario.id, email: usuario.email}; // Obtiene el id y el email del usuario.
    const duracion = {expiresIn: '1h'}; // Configura el tiempo de duración del token.

    return jwt.sign(datosUsuario, claveSecreta, duracion); // Retorna un token.
};