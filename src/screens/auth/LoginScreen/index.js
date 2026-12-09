import { Text, TouchableOpacity, View } from 'react-native';
import { estilos } from './styles';

export default function LoginScreen({ navigation }) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Iniciar sesión</Text>
      <Text style={estilos.subtitulo}>Pantalla en construcción</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={estilos.enlace}>Crear una cuenta nueva</Text>
      </TouchableOpacity>
    </View>
  );
}
