import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
    backgroundColor: '#FFFFFF',
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    marginBottom: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#262626',
  },
  subtitulo: {
    marginTop: 4,
    fontSize: 14,
    color: '#8E8E8E',
  },
  tarjeta: {
    width: '100%',
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
  },
  etiqueta: {
    fontSize: 12,
    color: '#8E8E8E',
    marginTop: 8,
  },
  dato: {
    fontSize: 16,
    fontWeight: '500',
    color: '#262626',
  },
  seccionTitulo: {
    alignSelf: 'flex-start',
    marginTop: 28,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#262626',
  },
  boton: {
    width: '100%',
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#2563EB',
  },
  botonDeshabilitado: {
    opacity: 0.7,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  botonSalir: {
    width: '100%',
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#DC2626',
  },
});
