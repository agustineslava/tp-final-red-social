import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { obtenerMensajeError } from '../erroresFirebase';
import { validarLogin } from '../validaciones';
import { estilos } from './styles';

export default function LoginScreen({ navigation }) {
  // Guardan lo que el usuario va escribiendo
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const manejarIngreso = async () => {
    const errorValidacion = validarLogin(email, contrasena);
    setError(errorValidacion);
    if (errorValidacion) return;

    setCargando(true);
    try {
      // Si sale bien, AppNavigator detecta la sesión y muestra el Home
      await signInWithEmailAndPassword(auth, email.trim(), contrasena);
    } catch (errorFirebase) {
      setError(obtenerMensajeError(errorFirebase.code));
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={estilos.contenedor}>
      {/* Sube el contenido para que el teclado no tape los campos */}
      <KeyboardAvoidingView
        style={estilos.formulario}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Text style={estilos.titulo}>Red Social</Text>

        <TextInput
          style={estilos.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#8E8E8E"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TextInput
          style={estilos.input}
          placeholder="Contraseña"
          placeholderTextColor="#8E8E8E"
          value={contrasena}
          onChangeText={setContrasena}
          secureTextEntry
          autoCapitalize="none"
        />

        {error ? <Text style={estilos.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[estilos.boton, cargando && estilos.botonDeshabilitado]}
          onPress={manejarIngreso}
          disabled={cargando}
        >
          {cargando ? (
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
