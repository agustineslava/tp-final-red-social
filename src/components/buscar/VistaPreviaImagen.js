import { Modal, Pressable, StyleSheet, View } from 'react-native';
import PostCard from '../PostCard';

// Vista previa de una publicación en un Modal.
// Se cierra con el botón "atrás" de Android (onRequestClose) o tocando afuera de la tarjeta.
export default function VistaPreviaImagen({ publicacion, onCerrar }) {
  return (
    <Modal
      visible={!!publicacion}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCerrar}
    >
      <View style={styles.fondo}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCerrar} />
        {publicacion ? (
          <View style={styles.tarjeta}>
            <PostCard publicacion={publicacion} />
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    justifyContent: 'center', 
    backgroundColor: 'rgba(0,0,0,0.4)', 
  },

  tarjeta: {
    backgroundColor: '#121212',
    paddingTop: 24,
    borderRadius : 20,
  },
});
