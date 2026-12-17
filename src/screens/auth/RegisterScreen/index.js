/**
 * RegisterScreen.js
 * Pantalla de registro de Memegram.
 * Valida los datos del formulario y crea la cuenta en Firebase
 * con createUserWithEmailAndPassword.
 */

import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { obtenerMensajeError } from '../erroresFirebase';
import LogoMemegram from '../../../components/LogoMemegram';
import { estilos } from './styles';

// texto + @ + texto + punto + texto, sin espacios
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { nombreUsuario: '', email: '', contrasena: '', confirmarContrasena: '' },
  });

  // Error que devuelve Firebase (correo ya registrado, etc.)
  const [errorFirebase, setErrorFirebase] = useState('');

  const registrar = async ({ nombreUsuario, email, contrasena }) => {
    setErrorFirebase('');
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email.trim(), contrasena);
      // Firebase crea la cuenta sin nombre, así que se guarda en un segundo paso
      await updateProfile(credencial.user, { displayName: nombreUsuario.trim() });
      await credencial.user.reload(); // avisa que el nombre ya está guardado
    } catch (error) {
      setErrorFirebase(obtenerMensajeError(error.code));
    }
  };

  return (
    <SafeAreaView style={estilos.contenedor}>
      <KeyboardAvoidingView
        style={estilos.contenedor}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Permite desplazarse si el teclado tapa parte del formulario */}
        <ScrollView contentContainerStyle={estilos.formulario} keyboardShouldPersistTaps="handled">
          <View style={estilos.cabecera}>
            <LogoMemegram vertical tamanoLogo={90} tamanoTexto={42} />
          </View>
          <Text style={estilos.titulo}>Creá tu cuenta</Text>
          <Text style={estilos.subtitulo}>Compartí memes y mirá los de tus amigos.</Text>

          <View style={estilos.campo}>
            <Controller
              control={control}
              name="nombreUsuario"
              rules={{
                required: 'El nombre de usuario es obligatorio.',
                minLength: {
                  value: 3,
                  message: 'El nombre de usuario debe tener al menos 3 caracteres.',
                },
                pattern: {
                  value: /^\S+$/,
                  message: 'El nombre de usuario no puede tener espacios.',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[estilos.input, errors.nombreUsuario && estilos.inputError]}
                  placeholder="Nombre de usuario (ej: agus_eslava)"
                  placeholderTextColor="#8E8E8E"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}
            />
            {errors.nombreUsuario && (
              <Text style={estilos.error}>{errors.nombreUsuario.message}</Text>
            )}
          </View>

          <View style={estilos.campo}>
            <Controller
              control={control}
              name="email"
              rules={{
                required: 'El correo electrónico es obligatorio.',
                pattern: {
                  value: formatoEmail,
                  message: 'Ingresá un correo electrónico válido.',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[estilos.input, errors.email && estilos.inputError]}
                  placeholder="Correo electrónico"
                  placeholderTextColor="#8E8E8E"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}
            />
            {errors.email && <Text style={estilos.error}>{errors.email.message}</Text>}
          </View>

          <View style={estilos.campo}>
            <Controller
              control={control}
              name="contrasena"
              rules={{
                required: 'La contraseña es obligatoria.',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres.',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[estilos.input, errors.contrasena && estilos.inputError]}
                  placeholder="Contraseña"
                  placeholderTextColor="#8E8E8E"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry
                  autoCapitalize="none"
                />
              )}
            />
            {errors.contrasena && <Text style={estilos.error}>{errors.contrasena.message}</Text>}
          </View>

          <View style={estilos.campo}>
            <Controller
              control={control}
              name="confirmarContrasena"
              rules={{
                required: 'Confirmá tu contraseña.',
                // Compara con lo que se escribió en el campo de contraseña
                validate: (valor) =>
                  valor === getValues('contrasena') || 'Las contraseñas no coinciden.',
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[estilos.input, errors.confirmarContrasena && estilos.inputError]}
                  placeholder="Confirmar contraseña"
                  placeholderTextColor="#8E8E8E"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  secureTextEntry
                  autoCapitalize="none"
                />
              )}
            />
            {errors.confirmarContrasena && (
              <Text style={estilos.error}>{errors.confirmarContrasena.message}</Text>
            )}
          </View>

          {errorFirebase ? <Text style={estilos.errorGeneral}>{errorFirebase}</Text> : null}

          <TouchableOpacity
            style={[estilos.boton, isSubmitting && estilos.botonDeshabilitado]}
            onPress={handleSubmit(registrar)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={estilos.textoBoton}>Registrarte</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.botonSecundario}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={estilos.textoBotonSecundario}>Ya tengo una cuenta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
