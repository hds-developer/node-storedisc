/** 
 * Gestiona la solicitud de autenticación del cliente al end-point.
 * Interactua con la lógica de negocio generando o no un login.
*/

import { generarToken } from "../data/token.js"; // Importa la funcionalidad para generar un token.

export const login = async (req, res) => { // Loguea al usuario.
    const {email, password} = req.body; // Obtiene los datos del formulario de login.

    if(email === 'test@gmail.com' && password === '123456' ){ // Si coinciden los datos.
        const usuario = {email: email, id: '123'};
        const token = await generarToken(usuario); // Genera un token.
        res.json({token}); // Responde con un token.
    }else{ // Entonces no coinciden los datos.
        res.sendStatus(401); // Responde con un error.
    }
}; 