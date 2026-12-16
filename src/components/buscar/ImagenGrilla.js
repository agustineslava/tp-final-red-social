import { Image, Pressable, StyleSheet } from 'react-native';

// Una celda cuadrada de la grilla.
// onAbrir(publicacion): se llama al mantener presionado.
export default function ImagenGrilla({ publicacion, lado, onAbrir }) {
  return (
    <Pressable
      style={[styles.celda, { width: lado, height: lado }]}
      onLongPress={() => onAbrir(publicacion)}
      delayLongPress={300}
    >
      <Image source={publicacion.imagen} style={styles.imagen} resizeMode="cover" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  celda: {
    padding: 1, // separación fina entre fotos
  },
  imagen: {
    width: '100%',
    height: '100%',
    backgroundColor: '#EFEFEF',
  },
});
