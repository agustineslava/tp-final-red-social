/**
 * HomeScreen.js
 * Pantalla principal de Memegram.
 * Saluda al usuario por su displayName (o su email si no tiene)
 * y muestra el feed de publicaciones usando PostCard.
 */

import { FlatList, View } from 'react-native';
import PostCard from '../../../components/PostCard';
import { publicaciones } from '../../../data/postsData';
import { estilos } from './styles';

export default function HomeScreen() {
  return (
    <View style={estilos.contenedor}>
      <FlatList
        data={publicaciones}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard publicacion={item} />}
        contentContainerStyle={estilos.lista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}