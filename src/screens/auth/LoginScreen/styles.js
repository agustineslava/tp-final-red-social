import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#000000',
  },
  formulario: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  cabecera: {
    alignItems: 'center',
    marginBottom: 32,
  },
  campo: {
    marginBottom: 12,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#262626',
    borderRadius: 6,
    backgroundColor: '#121212',
    fontSize: 14,
    color: '#FFFFFF',
  },
  inputError: {
    borderColor: '#FF4D6D',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#FF4D6D',
  },
  errorGeneral: {
    marginBottom: 4,
    textAlign: 'center',
    fontSize: 13,
    color: '#FF4D6D',
  },
  boton: {
    height: 48,
    marginTop: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#D6249F', // magenta del logo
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
    borderTopColor: '#262626',
  },
  textoPie: {
    fontSize: 13,
    color: '#8E8E8E',
  },
  enlace: {
    fontSize: 13,
    fontWeight: '600',
    color: '#00D4FF', // cian del logo
  },
});