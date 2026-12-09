// Cada función devuelve el mensaje de error, o '' si los datos están bien

// texto + @ + texto + punto + texto, sin espacios
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarLogin(email, contrasena) {
  if (!email.trim() || !contrasena) {
    return 'Completá todos los campos.';
  }
  if (!formatoEmail.test(email.trim())) {
    return 'Ingresá un correo electrónico válido.';
  }
  if (contrasena.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  return '';
}

export function validarRegistro(email, contrasena, nombreUsuario) {
  if (!nombreUsuario.trim()) {
    return 'Completá todos los campos.';
  }
  // El resto de las reglas son las mismas que en el login
  return validarLogin(email, contrasena);
}
