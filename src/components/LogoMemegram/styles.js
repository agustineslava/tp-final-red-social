import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vertical: {
    flexDirection: 'column',
  },
  titulo: {
    fontFamily: 'GrandHotel_400Regular', // cargada en App.js
    color: '#FFFFFF',
  },
  tituloHorizontal: {
    marginLeft: 8,
  },
  tituloVertical: {
    marginTop: 8,
  },
});