import { estilos } from './styles';
import { View, Text, StyleSheet, Alert, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { auth } from '../../../config/firebase';


export default function HomeScreen() {
  const publicaciones = [{
    id : 1,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil1.jpeg'),
    userName : "Garfield",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 2,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil2.jpeg'),
    userName : "Mariana",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 3,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil3.jpeg'),
    userName : "Gumball Waterson",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 4,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil4.jpeg'),
    userName : "Micaela",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 5,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil5.jpeg'),
    userName : "Rigby",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 6,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil6.jpeg'),
    userName : "Lisa Simpson",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 7,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil7.jpeg'),
    userName : "Rick Sanchez",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 8,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil8.jpeg'),
    userName : "Star Butterfly",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 9,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil9.jpeg'),
    userName : "Timmy Turner",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
  },
  {
    id : 10,
    fotoPerfil : require('../../../components/fotoPerfil/fotoperfil10.jpeg'),
    userName : "Polar",
    imagen : require(''),
    descripcion : "",
    likes : 245,
    comentarios : 32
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
            style = {estilos.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
            <ScrollView
                contentContainerStyle = {estilos.container}
                keyboardShouldPersistTaps="handled"
            >                
            <View style = {estilos.contenedor}>  
                <Text style={estilos.titulo}>Home</Text>
                <Text style={estilos.subtitulo}>¡Bienvenido, {nombre}!</Text>
            </View>
            </ScrollView>
  </KeyboardAvoidingView>
  );
}
