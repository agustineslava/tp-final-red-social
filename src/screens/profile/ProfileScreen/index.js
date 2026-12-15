import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { estilos } from './styles';

const FOTO_PERFIL = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9yOwMdryaTohpdwAmc09Ouj7O3j3NfFVH7gpi9fTARSBIuQW8Kalfrg20&s=10';

export default function ProfileScreen() {

  const [nombreActual, setNombreActual] = useState(auth.currentUser?.displayName ?? '');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { nombre: '' } });

  const onSubmit = async ({ nombre }) => {
    const nuevoNombre = nombre.trim();
    try {
      // Actualiza el displayName en Firebase y en auth.currentUser
      await updateProfile(auth.currentUser, { displayName: nuevoNombre });
      setNombreActual(nuevoNombre); // refleja el cambio en esta pantalla
      reset(); // limpia el input
      Alert.alert('Listo', 'Tu nombre fue actualizado.');
    } catch {
      Alert.alert('No se pudo actualizar', 'Ocurrió un error. Inténtalo nuevamente.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      Alert.alert('No se pudo cerrar sesión', 'Ocurrió un error. Inténtalo nuevamente.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={estilos.contenedor} keyboardShouldPersistTaps="handled">
        <Image source={{ uri: FOTO_PERFIL }} style={estilos.foto} />
        <Text style={estilos.titulo}>{nombreActual || 'Sin nombre'}</Text>
        <Text style={estilos.subtitulo}>{auth.currentUser?.email}</Text>

        <View style={estilos.tarjeta}>
          <Text style={estilos.etiqueta}>Nombre de usuario</Text>
          <Text style={estilos.dato}>{nombreActual || 'Sin nombre'}</Text>

          <Text style={estilos.etiqueta}>Correo electrónico</Text>
          <Text style={estilos.dato}>{auth.currentUser?.email}</Text>
        </View>

        <TouchableOpacity style={estilos.botonSalir} onPress={handleSignOut} accessibilityRole="button">
          <Text style={estilos.textoBoton}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}