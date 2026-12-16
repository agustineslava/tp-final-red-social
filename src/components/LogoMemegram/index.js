import { Image, Text, View } from 'react-native';
import { estilos } from './styles.js';

// Logo + título "Memegram". Horizontal por defecto, o vertical con la prop "vertical"
export default function LogoMemegram({ tamanoLogo = 30, tamanoTexto = 28, vertical = false }) {
  return (
    <View style={[estilos.contenedor, vertical && estilos.vertical]}>
      <Image
        source={require('../../../assets/logoMemegram.png')}
        style={{ width: tamanoLogo, height: tamanoLogo }}
        resizeMode="contain"
      />
      <Text
        style={[
          estilos.titulo,
          { fontSize: tamanoTexto },
          vertical ? estilos.tituloVertical : estilos.tituloHorizontal,
        ]}
      >
        Memegram
      </Text>
    </View>
  );
}