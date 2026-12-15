import { useEffect, useRef, useState } from 'react';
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
  Keyboard,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { estilos } from './styles';
import { LinearGradient } from 'expo-linear-gradient';

const FOTO_PERFIL = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeAJMNbuUxVWdJaemF8cXXJqLwAhTc7RGaJssnTDe-xjG-RYDIwXA3NAI_&s=10';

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
    await updateProfile(auth.currentUser, { displayName: nuevoNombre });
    setNombreActual(nuevoNombre);
    reset();
    setEditando(false); // <-- oculta el formulario
    Alert.alert('Listo', 'Tu nombre fue actualizado.');
  } catch {
    Alert.alert('No se pudo actualizar', 'Ocurrió un error. Inténtalo nuevamente.');
  }
};

const cancelarEdicion = () => {
  reset();           // limpia el texto y los errores
  setEditando(false);
};;

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      Alert.alert('No se pudo cerrar sesión', 'Ocurrió un error. Inténtalo nuevamente.');
    }
  };

  const [editando, setEditando] = useState(false);

  const scrollRef = useRef(null);

  useEffect(() => {
    const sub = Keyboard.addListener('keyboardDidShow', () => {
      scrollRef.current?.scrollToEnd({ animated: true });
    });

  return () => sub.remove(); // limpieza al desmontar
}, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={estilos.contenedor}
        keyboardShouldPersistTaps="handled"
      >
        
        <LinearGradient
          colors={['#FF2E9F', '#7B2FF7', '#00D4FF']}
          start={{ x: 1, y: 1 }}   // arriba a la izquierda
          end={{ x: 0, y: 0 }}     // abajo a la derecha
          style={estilos.aro}
        >
          {<Image source={{ uri: FOTO_PERFIL }} style={estilos.foto} />}
        </LinearGradient>
        <Text style={estilos.titulo}>{nombreActual || 'Sin nombre'}</Text>
        <View style={estilos.tarjeta}>
          <Text style={estilos.etiqueta}>Nombre de usuario</Text>
          <Text style={estilos.dato}>{nombreActual || 'Sin nombre'}</Text>

          <Text style={estilos.etiqueta}>Correo electrónico</Text>
          <Text style={estilos.dato}>{auth.currentUser?.email}</Text>
        </View>
       {!editando ? (
  <TouchableOpacity
    style={estilos.boton}
    onPress={() => setEditando(true)}
    accessibilityRole="button"
  >
    <Text style={estilos.textoBoton}>Cambiar nombre de usuario</Text>
  </TouchableOpacity>
) : (
  <>
    <Controller
      control={control}
      name="nombre"
      rules={{
        required: 'El nombre es obligatorio',
        minLength: { value: 2, message: 'Mínimo 2 caracteres' },
        maxLength: { value: 30, message: 'Máximo 30 caracteres' },
      }}
      render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
          style={[estilos.input, errors.nombre && estilos.inputError]}
          placeholder="Nuevo nombre"
          placeholderTextColor="#7f8c8d"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          editable={!isSubmitting}
          autoFocus
        />
      )}
    />
    {errors.nombre ? <Text style={estilos.textoError}>{errors.nombre.message}</Text> : null}

    <TouchableOpacity
      style={[estilos.boton, isSubmitting && estilos.botonDeshabilitado]}
      onPress={handleSubmit(onSubmit)}
      disabled={isSubmitting}
      accessibilityRole="button"
    >
      {isSubmitting ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={estilos.textoBoton}>Guardar nombre</Text>
      )}
    </TouchableOpacity>

    <TouchableOpacity
      style={estilos.botonCancelar}
      onPress={cancelarEdicion}
      disabled={isSubmitting}
      accessibilityRole="button"
    >
      <Text style={estilos.textoCancelar}>Cancelar</Text>
    </TouchableOpacity>
  </>
)}

      {!editando && (
        <TouchableOpacity style={estilos.botonSalir} onPress={handleSignOut} accessibilityRole="button">
          <Text style={estilos.textoBoton}>Cerrar sesión</Text>
        </TouchableOpacity>
      )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}