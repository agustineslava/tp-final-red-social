import { Image, Pressable, StyleSheet } from 'react-native';

// Una celda cuadrada de la grilla.
// onMantener(imagen): se llama al mantener presionado.
// onSoltar(): se llama al soltar el dedo.
export default function ImagenGrilla({ imagen, lado, onMantener, onSoltar }) {
  return (
    <Pressable
      style={[styles.celda, { width: lado, height: lado }]}
      onLongPress={() => onMantener(imagen)}
      delayLongPress={300}
      onPressOut={onSoltar}
    >
      <Image source={imagen.source} style={styles.imagen} resizeMode="cover" />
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
