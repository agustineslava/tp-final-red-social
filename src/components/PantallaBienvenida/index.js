import { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import useNombreUsuario from '../../hooks/useNombreUsuario';
import LogoMemegram from '../LogoMemegram';
import { estilos } from './styles';

// Pantalla de carga con el saludo: se muestra al abrir la app o al iniciar sesión
export default function PantallaBienvenida() {
  const nombre = useNombreUsuario();
  const opacidad = useRef(new Animated.Value(0)).current;

  // Aparición suave del contenido
  useEffect(() => {
    Animated.timing(opacidad, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [opacidad]);

  return (
    <View style={estilos.contenedor}>
      <StatusBar style="light" />
      <Animated.View style={[estilos.contenido, { opacity: opacidad }]}>
        <LogoMemegram vertical tamanoLogo={130} tamanoTexto={48} />
        <Text style={estilos.saludo}>¡Bienvenido, {nombre}!</Text>
        <ActivityIndicator size="small" color="#0095F6" style={estilos.cargando} />
      </Animated.View>
    </View>
  );
}