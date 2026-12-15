import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 48,
    backgroundColor: '#000000',
  },
    aro: {
    width: 170,
    height: 170,
    borderRadius: 90,
    borderWidth: 0,
    marginBottom: 16,
    alignItems:"center",
    alignSelf: "center"
  },
  foto: {
    marginTop: 5,
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  tarjeta: {
    width: '100%',
    marginTop: 16,
    padding: 16,
    borderRadius: 15,
    borderColor: '#ffffff',
    borderWidth: 2,
    backgroundColor: "#000000"
    
  },
  etiqueta: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 8,
  },
  dato: {
    fontSize: 18,
    fontWeight: '500',
    color: '#995cfa',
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
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#009dbd',
  },
  botonDeshabilitado: {
    opacity: 0.6,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  botonSalir: {
    width: '100%',
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#dc264e',
  },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
    color: '#111827',
    marginTop: 9,
  },
  inputError: {
    borderColor: '#DC2626',
  },
  textoError: {
    alignSelf: 'flex-start',
    marginTop: 4,
    fontSize: 13,
    color: '#DC2626',
  },

  botonCancelar: {
    width: '100%',
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#272727',
},
textoCancelar: {
  color: '#d6d6d6',
  fontSize: 14,
  fontWeight: '600',
},
});
