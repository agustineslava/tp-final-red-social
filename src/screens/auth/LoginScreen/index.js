/**
 * LoginScreen.js
 * Pantalla de inicio de sesión de Memegram.
 * Valida el correo y la contraseña, y autentica al usuario
 * en Firebase con signInWithEmailAndPassword.
 */

import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { obtenerMensajeError } from '../erroresFirebase';
import LogoMemegram from '../../../components/LogoMemegram';
import { estilos } from './styles';

// texto + @ + texto + punto + texto, sin espacios
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
  // Un solo useForm maneja los valores y errores de todos los campos
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: '', contrasena: '' },
  });

  // Error que devuelve Firebase (credenciales incorrectas, etc.)
  const [errorFirebase, setErrorFirebase] = useState('');

  // Solo se ejecuta si las validaciones de los campos pasaron
  const ingresar = async ({ email, contrasena }) => {
    setErrorFirebase('');
    try {
      // Si sale bien, AppNavigator detecta la sesión y muestra el Home
      await signInWithEmailAndPassword(auth, email.trim(), contrasena);
    } catch (error) {
      setErrorFirebase(obtenerMensajeError(error.code));
    }
  };

  return (
    <SafeAreaView style={estilos.contenedor}>
      <KeyboardAvoidingView
        style={estilos.formulario}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={estilos.cabecera}>
          <LogoMemegram vertical tamanoLogo={110} tamanoTexto={48} />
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

        {errorFirebase ? <Text style={estilos.errorGeneral}>{errorFirebase}</Text> : null}

        <TouchableOpacity
          style={[estilos.boton, isSubmitting && estilos.botonDeshabilitado]}
          onPress={handleSubmit(ingresar)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBoton}>Iniciar sesión</Text>
          )}
        </TouchableOpacity>
      </KeyboardAvoidingView>

      <View style={estilos.pie}>
        <Text style={estilos.textoPie}>¿No tenés una cuenta? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={estilos.enlace}>Registrate</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
