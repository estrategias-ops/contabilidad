import { admin } from '../lib/firebaseAdmin.js';
import { validateSuperAdmin } from '../lib/authService.js';

export default async function handler(req, res) {
  // Solo aceptamos peticiones POST (envío de credenciales)
  if (req.method !== 'POST') {
    return res.status(405).json({ message: "Método no permitido" });
  }

  const { email, password } = req.body;

  try {
    // ========================================================
    // DELEGACIÓN A LA CARPETA LIB
    // ========================================================
    // Llamamos a la lógica segura que ahora vive en lib/authService.js
    const authData = await validateSuperAdmin(email, password);
    
    return res.status(200).json({ 
      success: true,
      ...authData
    });

  } catch (error) {
    console.error("Error en auth:", error);
    // Controlamos el tipo de error para dar la respuesta adecuada al frontend
    if (error.message.includes("Credenciales") || error.message.includes("autorizado")) {
      return res.status(401).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error interno del servidor" });
  }
}
