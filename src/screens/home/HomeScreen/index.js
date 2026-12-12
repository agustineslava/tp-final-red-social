import { estilos } from './styles';
import { View, Text, KeyboardAvoidingView, Platform, FlatList, Image } from 'react-native';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { auth } from '../../../config/firebase';

export default function HomeScreen() {
  const publicaciones = [{
    id : 1,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil1.jpeg'),
    userName : "Garfield",
    imagen : require('../../../components/fotoPublicacion/publicacion1.jpeg'),
    descripcion : "Viernes de pelis",
    likes : 245,
    comentarios : 32,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')
  },
  {
    id : 2,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil2.jpeg'),
    userName : "Mariana",
    imagen : require('../../../components/fotoPublicacion/publicacion2.jpeg'),
    descripcion : "Escapadita de finde!!",
    likes : 182,
    comentarios : 15,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png') 
  },
  {
    id : 3,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil3.jpeg'),
    userName : "Gumball Waterson",
    imagen : require('../../../components/fotoPublicacion/publicacion3.jpeg'),
    descripcion : "Fotito con la maquina y la nave",
    likes : 390,
    comentarios : 48,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')
  },
  {
    id : 4,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil4.jpeg'),
    userName : "Micaela",
    imagen : require('../../../components/fotoPublicacion/publicacion4.jpeg'),
    descripcion : "#UNOFINAL",
    likes : 567,
    comentarios : 67,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')  
  },
  {
    id : 5,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil5.jpeg'),
    userName : "Rigby",
    imagen : require('../../../components/fotoPublicacion/publicacion5.jpeg'),
    descripcion : "Creo que rompimos algo con Mordo PD: Creo que Benson se enojo" ,
    likes : 123,
    comentarios : 21,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
  {
    id : 6,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil6.jpeg'),
    userName : "Lisa Simpson",
    imagen : require('../../../components/fotoPublicacion/publicacion6.jpeg'),
    descripcion : "Modo hippie",
    likes : 891,
    comentarios : 95,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
  {
    id : 7,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil7.jpeg'),
    userName : "Rick Sanchez",
    imagen : require('../../../components/fotoPublicacion/publicacion7.jpeg'),
    descripcion : "Pensando que mas inventar",
    likes : 432,
    comentarios : 43,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
  {
    id : 8,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil8.jpeg'),
    userName : "Star Butterfly",
    imagen : require('../../../components/fotoPublicacion/publicacion8.jpeg'),
    descripcion : "No soy bruja soy MAGICA",
    likes : 276,
    comentarios : 28,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
  {
    id : 9,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil9.jpeg'),
    userName : "Timmy Turner",
    imagen : require('../../../components/fotoPublicacion/publicacion9.jpeg'),
    descripcion : "Noche de play, que bronca me dan los ratas.",
    likes : 654,
    comentarios : 76,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
  {
    id : 10,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil10.jpeg'),
    userName : "Polar",
    imagen : require('../../../components/fotoPublicacion/publicacion10.jpeg'),
    descripcion : "Enseñar es mi pasion",
    likes : 318,
    comentarios : 19,
    imagenLike : require('../../../components/iconos/like.png'),
    imagenComentario : require('../../../components/iconos/Comentar.png')    
  },
]

  const [nombre, setNombre] = useState('');

  useFocusEffect(
    useCallback(() => {
      const actualizarNombre = async () => {
        try {
          const usuario = auth.currentUser;
          if (usuario) {
            await usuario.reload();
            const usuarioActual = auth.currentUser;
            setNombre(
              usuarioActual.displayName || usuarioActual.email
            );
          }
        } catch (error) {
          console.log('Error al obtener usuario:', error);
        }
      };
      actualizarNombre();
    }, [])
  );

  return (
    <KeyboardAvoidingView
    style={estilos.screen}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        data={publicaciones}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={estilos.container}
        keyboardShouldPersistTaps="handled"

        ListHeaderComponent={
          <View style={estilos.contenedor}>
            <Text style={estilos.titulo}>Home</Text>
            <Text style={estilos.subtitulo}>
              ¡Bienvenido, {nombre}!
            </Text>
          </View>
        }

        renderItem={({ item }) => (
          <View style={estilos.contenedor}>
          <View style={estilos.posts}>
            <View style={estilos.encabezado}>
              <Image
                style={estilos.per}
                source={item.fotoPerfil}
              />
              <Text style={estilos.name}>{item.userName}</Text>
            </View>
            <View style={estilos.contenido}>
              <Image
                style={estilos.publi}
                source={item.imagen}
              />
            </View>
            <View style={estilos.mecom}>
              <Image source={item.imagenLike} style = {estilos.imglike} />
              <Text style={estilos.mg}>{item.likes}</Text>
              <Image source={item.imagenComentario} style = {estilos.imgcom} />
              <Text style={estilos.mg}>{item.comentarios}</Text>
            </View>
            <View style={estilos.namedesc}>
              <Text style = {estilos.descname}>
                <Text style={estilos.name}>{item.userName}</Text>
                <Text style={estilos.desc}> {item.descripcion}</Text>
              </Text>
            </View>
          </View>
          </View>
        )}
      />
  </KeyboardAvoidingView>
);
}
