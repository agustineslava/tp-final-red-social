/**
 * erroresFirebase.js
 * Traduce los códigos de error de Firebase Authentication
 * a mensajes claros en español para Login y Registro.
 */

// Traduce los códigos de error de Firebase a mensajes para el usuario
const mensajes = {
  'auth/invalid-credential': 'El correo o la contraseña son incorrectos.',
  'auth/user-not-found': 'El correo o la contraseña son incorrectos.',
  'auth/wrong-password': 'El correo o la contraseña son incorrectos.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
  'auth/invalid-email': 'Ingresá un correo electrónico válido.',
  'auth/weak-password': 'La contraseña es demasiado débil.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada.',
  'auth/too-many-requests': 'Demasiados intentos. Probá de nuevo más tarde.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu internet.',
  'auth/operation-not-allowed': 'El ingreso con correo no está habilitado en Firebase.',
};

export function obtenerMensajeError(codigo) {
  return mensajes[codigo] || 'Ocurrió un error. Intentá de nuevo.';
}
