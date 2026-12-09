import { Text, TouchableOpacity, View } from 'react-native';
import { estilos } from './styles';

export default function RegisterScreen({ navigation }) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Registro</Text>
      <Text style={estilos.subtitulo}>Pantalla en construcción</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={estilos.enlace}>Ya tengo una cuenta</Text>
      </TouchableOpacity>
    </View>
  );
}
