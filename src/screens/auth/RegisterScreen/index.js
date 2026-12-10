import { use, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../../config/firebase';
import { obtenerMensajeError } from '../erroresFirebase';
import { validarRegistro } from '../validaciones';
import { estilos } from './styles';
import { send } from 'node:process';

export default function RegisterScreen({ navigation }) {
  const [send, setSend] = useState ('');
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  // El nombre de usuario es solo para mostrar: se ingresa con el correo
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const manejarRegistro = async () => {
    const errorValidacion = validarRegistro(email, contrasena, nombreUsuario);
    setError(errorValidacion);
    if (errorValidacion) return;

    setCargando(true);
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email.trim(), contrasena);
      // Firebase crea la cuenta sin nombre, así que se guarda en un segundo paso
      await updateProfile(credencial.user, { displayName: nombreUsuario.trim() });
    } catch (errorFirebase) {
      setError(obtenerMensajeError(errorFirebase.code));
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={estilos.contenedor}>
      <KeyboardAvoidingView
        style={estilos.contenedor}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Permite desplazarse si el teclado tapa parte del formulario */}
        <ScrollView
          contentContainerStyle={estilos.formulario}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={estilos.titulo}>Creá tu cuenta en Red Social</Text>
          <Text style={estilos.subtitulo}>Compartí fotos y mirá las de tus amigos.</Text>

          <Text style={estilos.etiqueta}>Correo electrónico</Text>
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

          <Text style={estilos.etiqueta}>Contraseña</Text>
          <TextInput
            style={estilos.input}
            placeholder="Contraseña"
            placeholderTextColor="#8E8E8E"
            value={contrasena}
            onChangeText={setContrasena}
            secureTextEntry
            autoCapitalize="none"
          />

          <Text style={estilos.etiqueta}>Nombre de usuario</Text>
          <TextInput
            style={estilos.input}
            placeholder="Nombre de usuario"
            placeholderTextColor="#8E8E8E"
            value={nombreUsuario}
            onChangeText={setNombreUsuario}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {error ? <Text style={estilos.error}>{error}</Text> : null}

          <TouchableOpacity
            style={[estilos.boton, cargando && estilos.botonDeshabilitado]}
            onPress={manejarRegistro}
            disabled={cargando}
          >
            {cargando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={estilos.textoBoton}>Registrarte</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.botonSecundario}
            onPress={() => navigation.navigate('Login', {nombre: send})}
          >
            <Text style={estilos.textoBotonSecundario}>Ya tengo una cuenta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
