import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#262626',
    marginTop: 20,
  },
  subtitulo: {
    marginTop: 5,
    fontSize: 20,
    color: '#474747',
  },
  posts : {
    width : 320,
    height : 470,
    padding: 10,
    marginBottom: 10,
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
  },
  contenido : {
    width: 160, 
  },
  publi : {
    height: 365,
    width: 300,
    borderRadius : 10,
  },
  mecom : {
    flexDirection : 'row',
    gap: 10,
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
    width: 190
  },
  desc2:{
    textAlign: 'left',
    fontWeight: 400,
    width: 190,
  },
  imglike : {
    width: 30,
    height: 19
  },
  imgcom : {
    width: 20,
    height: 20
  },
  mg : {
    fontWeight : 500
  }
});
