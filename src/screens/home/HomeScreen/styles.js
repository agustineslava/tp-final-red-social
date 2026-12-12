import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor:'black'
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginTop: 20,
  },
  subtitulo: {
    marginTop: 5,
    fontSize: 20,
    color: '#a09e9e',
  },
  posts : {
    width : 320,
    height : 470 ,
    padding: 15,
  },
  encabezado : {
    flexDirection : 'row',
    alignItems : 'center',
    gap: 5,
    marginBottom:10,
    paddingLeft: 10,
  },  
  per : {
    width : 40,
    height : 40,
    borderRadius : 160,
  },
  name : {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 10,
    color: 'white'
  },
  publi : {
    height: 340,
    width: 300,
    borderRadius : 10,
  },
  mecom : {
    flexDirection : 'row',
    gap: 5,
    paddingTop: 10,
    paddingLeft: 5,
  },
  namedesc : {
    flexDirection : 'row',
    gap:4,
    paddingLeft: 5,
  },
  desc : {
    fontWeight : 400,
    fontSize: 15,
    paddingTop: 12 ,
    flexShrink: 1,
    color:'white'
  },
  imglike : {
    width: 20,
    height: 20
  },
  imgcom : {
    width: 20,
    height: 20
  },
  mg : {
    fontWeight : 500,
    color: 'white'
  }
});
