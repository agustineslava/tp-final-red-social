/**
 * AppNavigator.js
 * Navegador principal de Memegram.
 * Según haya o no un usuario logueado en Firebase, muestra
 * las pestañas principales (MainTabs) o el flujo de acceso (AuthStack).
 */

import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../config/firebase';
import AuthStack from '../AuthStack';
import MainTabs from '../MainTabs';
import PantallaBienvenida from '../../components/PantallaBienvenida';
import { estilos } from './styles';

// Milisegundos que se muestra la pantalla de bienvenida
const DURACION_BIENVENIDA = 2500;

const tema = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0095F6',
    background: '#000000',
    card: '#000000',
    text: '#FFFFFF',
    border: '#262626',
  },
};

export default function AppNavigator() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [bienvenidaTerminada, setBienvenidaTerminada] = useState(false);

  useEffect(() => {
    // Se ejecuta al abrir la app y cada vez que se inicia o cierra sesión
    const cancelarSuscripcion = onAuthStateChanged(auth, (usuarioFirebase) => {
      setUsuario(usuarioFirebase);
      setCargando(false);
    });
    return cancelarSuscripcion;
  }, []);

  // Cada vez que hay un usuario nuevo logueado se muestra la bienvenida un rato
  useEffect(() => {
    if (!usuario) {
      setBienvenidaTerminada(false);
      return;
    }
    const temporizador = setTimeout(() => setBienvenidaTerminada(true), DURACION_BIENVENIDA);
    return () => clearTimeout(temporizador);
  }, [usuario]);

  if (cargando) {
    return (
      <View style={estilos.carga}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#0095F6" />
      </View>
    );
  }

  if (usuario && !bienvenidaTerminada) {
    return <PantallaBienvenida />;
  }

  return (
    <NavigationContainer theme={tema}>
      <StatusBar style="light" />
      {usuario ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}