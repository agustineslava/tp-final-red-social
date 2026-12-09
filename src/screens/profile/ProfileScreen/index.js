import { Text, View } from 'react-native';
import { estilos } from './styles';

export default function ProfileScreen() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Perfil</Text>
      <Text style={estilos.subtitulo}>Pantalla en construcción</Text>
    </View>
  );
}
