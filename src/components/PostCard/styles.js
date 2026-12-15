import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
    tarjeta: {
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  nombre: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#FFFFFF',
  },
    imagen: {
    borderRadius: 10,
  },
  acciones: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  contador: {
    color: '#FFFFFF',
    fontWeight: '500',
    marginLeft: 6,
  },
  iconoComentario: {
    marginLeft: 16,
  },
  pie: {
    marginTop: 8,
    fontSize: 15,
    color: '#FFFFFF',
  },
});