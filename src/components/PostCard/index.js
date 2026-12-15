import { Image, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { estilos } from './styles';

// Margen lateral de la tarjeta (tiene que coincidir con paddingHorizontal de estilos.tarjeta)
const MARGEN = 12;

// Tarjeta de una publicación del feed
export default function PostCard({ publicacion }) {
  const { fotoPerfil, userName, imagen, descripcion, likes, comentarios } = publicacion;

  // Ancho real de la pantalla: la foto es cuadrada y ocupa todo el ancho menos los márgenes
  const { width: anchoPantalla } = useWindowDimensions();
  const ladoImagen = anchoPantalla - MARGEN * 2;

  return (
    <View style={[estilos.tarjeta, { width: anchoPantalla }]}>
      <View style={estilos.encabezado}>
        <Image source={fotoPerfil} style={estilos.avatar} />
        <Text style={estilos.nombre}>{userName}</Text>
      </View>

      <Image
        source={imagen}
        style={[estilos.imagen, { width: ladoImagen, height: ladoImagen }]}
        resizeMode="cover"
      />

      <View style={estilos.acciones}>
        <Ionicons name="heart-outline" size={24} color="#FFFFFF" />
        <Text style={estilos.contador}>{likes}</Text>
        <Ionicons name="chatbubble-outline" size={22} color="#FFFFFF" style={estilos.iconoComentario} />
        <Text style={estilos.contador}>{comentarios}</Text>
      </View>

      <Text style={estilos.pie}>
        <Text style={estilos.nombre}>{userName}</Text> {descripcion}
      </Text>
    </View>
  );
}