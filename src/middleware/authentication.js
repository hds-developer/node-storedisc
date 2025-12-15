/** Realiza al autenticación del usuario. */
import jwt from 'jsonwebtoken'; // Importa la librería para generar los tokens.
import 'dotenv/config.js'; // Importa las variables de entorno.

const claveSecreta = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {
    const cabecera = req.headers['authorization']; // Obtiene la cabecera de autenticación.
    
    if(!cabecera){ // Si no existe la cabecera de autenticación.
        return res.status(401).json({error:'No se proporcionó un token.'}); // Emite un error. 
    }
        
    const token = cabecera.split(" ")[1]; // Obtiene el valor.
    
    if(!token){ // Si no hay un token.
        return res.sendStatus(401); // Emite un error.
    }

    jwt.verify(token, claveSecreta, (error) => { // Verifica el token con la palabra clave.
        if(error) return res.sendStatus(403); // Si hay un error al verificar, emite un error.
        next(); // Si se verifica correctamente continua.
    });
};