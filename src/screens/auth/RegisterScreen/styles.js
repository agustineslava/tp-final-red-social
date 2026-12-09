import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  formulario: {
    padding: 20,
  },
  titulo: {
    marginBottom: 8,
    fontSize: 22,
    fontWeight: '700',
    color: '#262626',
  },
  subtitulo: {
    marginBottom: 12,
    fontSize: 14,
    color: '#262626',
  },
  etiqueta: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 15,
    fontWeight: '600',
    color: '#262626',
  },
  input: {
    height: 52,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    borderRadius: 14,
    fontSize: 14,
    color: '#262626',
  },
  error: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 13,
    color: '#ED4956',
  },
  boton: {
    height: 46,
    marginTop: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 23,
    backgroundColor: '#0095F6',
  },
  botonDeshabilitado: {
    opacity: 0.6,
  },
  textoBoton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  botonSecundario: {
    height: 46,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DBDBDB',
    borderRadius: 23,
  },
  textoBotonSecundario: {
    fontSize: 14,
    fontWeight: '600',
    color: '#262626',
  },
});
