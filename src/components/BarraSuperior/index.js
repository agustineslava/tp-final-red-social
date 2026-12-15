import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoMemegram from '../LogoMemegram';
import { estilos } from './styles';

// Barra de arriba con el logo y el nombre de la app
export default function BarraSuperior() {
  // Deja espacio para la barra de estado del celular
  const { top } = useSafeAreaInsets();

  return (
    <View style={[estilos.barra, { paddingTop: top }]}>
      <LogoMemegram tamanoLogo={30} tamanoTexto={28} />
    </View>
  );
}