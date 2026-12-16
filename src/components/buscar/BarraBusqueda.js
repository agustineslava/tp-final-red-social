import { StyleSheet, TextInput } from 'react-native';

export default function BarraBusqueda() {
  return (
    <TextInput
      style={styles.buscador}
      placeholder="Buscar"
      placeholderTextColor="#8E8E8E"
    />
  );
}

const styles = StyleSheet.create({
  buscador: {
    height: 45,
    marginHorizontal: 15,
    marginBottom: 15,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#EFEFEF',
    fontSize: 15,
    color: '#262626',
  },
});
