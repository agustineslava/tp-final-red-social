import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LogoMemegram from '../LogoMemegram';
import useNombreUsuario from '../../hooks/useNombreUsuario';
import { estilos } from './styles';

// Barra de arriba con el logo y el nombre de la app.
// Con mostrarSaludo (solo en Home) agrega la bienvenida debajo del logo
export default function BarraSuperior({ mostrarSaludo = false }) {
  const nombre = useNombreUsuario();

  // Deja espacio para la barra de estado del celular
  const { top } = useSafeAreaInsets();

  return (
    <View style={[estilos.barra, { paddingTop: top }]}>
      <LogoMemegram tamanoLogo={30} tamanoTexto={28} />
      {mostrarSaludo && (
        <Text style={estilos.saludo} numberOfLines={1}>
          ¡Bienvenido, {nombre}!
        </Text>
      )}
    </View>
  );
}