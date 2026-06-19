import admin from 'firebase-admin';

// Vercel recicla las instancias de las funciones (Serverless).
// Esta validación evita el error de "Firebase app already exists"
if (!admin.apps.length) {
  try {
    // 1. Traemos la variable de entorno de Vercel
    const base64Key = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    
    if (!base64Key) {
      throw new Error('CRÍTICO: La variable FIREBASE_SERVICE_ACCOUNT_BASE64 no está definida.');
    }

    // 2. Decodificamos de Base64 a String (UTF-8)
    const serviceAccountJson = Buffer.from(base64Key, 'base64').toString('utf-8');
    
    // 3. Parseamos el String a un Objeto JSON de JavaScript
    const serviceAccount = JSON.parse(serviceAccountJson);

    // 4. Inicializamos Firebase Admin con privilegios absolutos
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    
    console.log('✅ Firebase Admin SDK conectado con éxito.');
  } catch (error) {
    console.error('❌ Error al inicializar Firebase Admin:', error);
  }
}

// Exportamos la base de datos (Firestore) y el objeto admin completo por si necesitas Auth
const db = admin.firestore();

export { admin, db };
