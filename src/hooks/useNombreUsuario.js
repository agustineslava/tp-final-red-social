import { useEffect, useState } from 'react';
import { onIdTokenChanged } from 'firebase/auth';
import { auth } from '../config/firebase';

// Devuelve el displayName del usuario (o su email si no tiene) y se actualiza solo
export default function useNombreUsuario() {
  const [nombre, setNombre] = useState(
    auth.currentUser?.displayName || auth.currentUser?.email || ''
  );

  useEffect(() => {
    // Se dispara al iniciar sesión y cada vez que se hace reload() del usuario
    const cancelarSuscripcion = onIdTokenChanged(auth, (usuario) => {
      if (usuario) setNombre(usuario.displayName || usuario.email);
    });
    return cancelarSuscripcion;
  }, []);

  return nombre;
}