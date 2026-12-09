import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../config/firebase';
import AuthStack from '../AuthStack';
import MainTabs from '../MainTabs';
import { estilos } from './styles';

const tema = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0095F6',
    background: '#FFFFFF',
    card: '#FFFFFF',
    text: '#262626',
    border: '#DBDBDB',
  },
};

export default function AppNavigator() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Se ejecuta al abrir la app y cada vez que se inicia o cierra sesión
    const cancelarSuscripcion = onAuthStateChanged(auth, (usuarioFirebase) => {
      setUsuario(usuarioFirebase);
      setCargando(false);
    });
    return cancelarSuscripcion;
  }, []);

  if (cargando) {
    return (
      <View style={estilos.carga}>
        <ActivityIndicator size="large" color="#0095F6" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={tema}>
      {usuario ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
