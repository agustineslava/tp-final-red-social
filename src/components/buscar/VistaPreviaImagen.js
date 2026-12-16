import { Image, StyleSheet, View } from 'react-native';

// Vista previa flotante: se muestra mientras hay una imagen seleccionada.
// pointerEvents="none" hace que no capture toques, así el dedo que mantiene
// presionado sigue siendo del Pressable de la grilla y puede detectar el "soltar".
export default function VistaPreviaImagen({ imagen }) {
  if (!imagen) return null;

  return (
    <View style={styles.fondo} pointerEvents="none">
      <View style={styles.tarjeta}>
        <Image source={imagen.source} style={styles.imagen} resizeMode="cover" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tarjeta: {
    justifyContent: 'center',
    width: '85%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  imagen: {
    width: '100%',
    height: '100%',
  },
});
