import { admin } from './firebaseAdmin.js';

// Toda la lógica secreta y reglas de validación viven aquí, 
// protegidas y centralizadas en la carpeta interna /lib
export async function validateSuperAdmin(email, password) {
  if (email === 'admin@emcotic.com') {
    // Vercel lee la variable de entorno configurada en tu panel
    const adminPassword = process.env.USER_ADMIN;

    if (password !== adminPassword) {
      throw new Error("Credenciales de administrador incorrectas");
    }

    // Si es correcto, generamos el token con Firebase Admin
    const customToken = await admin.auth().createCustomToken('master_admin');
    
    return {
      token: customToken,
      user: { nombre: 'Master Admin', rol: 'Administrador', email: email }
    };
  }
  
  throw new Error("Usuario no autorizado.");
}
