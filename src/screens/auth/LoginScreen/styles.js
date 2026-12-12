import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  formulario: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  titulo: {
    marginBottom: 32,
    textAlign: 'center',
    fontSize: 36,
    fontWeight: '700',
    color: '#262626',
  },
  campo: {
    marginBottom: 12,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    borderRadius: 6,
    backgroundColor: '#FAFAFA',
    fontSize: 14,
    color: '#262626',
  },
  inputError: {
    borderColor: '#ED4956',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#ED4956',
  },
  errorGeneral: {
    marginBottom: 4,
    textAlign: 'center',
    fontSize: 13,
    color: '#ED4956',
  },
  boton: {
    height: 48,
    marginTop: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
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
  pie: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#DBDBDB',
  },
  textoPie: {
    fontSize: 13,
    color: '#8E8E8E',
  },
  enlace: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0095F6',
  },
});
