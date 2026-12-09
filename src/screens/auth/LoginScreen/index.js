import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './styles';

export default function LoginScreen({ navigation }) {
  // Guardan lo que el usuario va escribiendo
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');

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

        {/* Todavía no hace nada: se conecta con Firebase más adelante */}
        <TouchableOpacity style={estilos.boton}>
          <Text style={estilos.textoBoton}>Iniciar sesión</Text>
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
