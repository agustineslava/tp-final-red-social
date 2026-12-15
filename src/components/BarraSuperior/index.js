import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { estilos } from './styles';

// Barra chica de arriba, donde va el logo de la app
export default function BarraSuperior() {
  // Deja espacio para la barra de estado del celular
  const { top } = useSafeAreaInsets();

  return (
    <View style={[estilos.barra, { paddingTop: top }]}>
      {/* Cuando tengan el logo, reemplazar el Text por:
          <Image source={require('../../../assets/logo.png')} style={estilos.logo} resizeMode="contain" /> */}
      <Text style={estilos.textoLogo}>Red Social</Text>
    </View>
  );
}