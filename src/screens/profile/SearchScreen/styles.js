import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 48,
  },
  buscador: {
    height: 40,
    marginHorizontal: 12,
    marginBottom: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#EFEFEF',
    fontSize: 15,
    color: '#262626',
  },
  // Cada celda es cuadrada; el padding de 1 deja la separación fina entre fotos
  celda: {
    padding: 1,
  },
  imagen: {
    width: '100%',
    height: '100%',
    backgroundColor: '#EFEFEF', // color mientras carga
  },
});
