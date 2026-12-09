import { Text, View } from 'react-native';
import { estilos } from './styles';

export default function HomeScreen() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Home</Text>
      <Text style={estilos.subtitulo}>Pantalla en construcción</Text>
    </View>
  );
}
