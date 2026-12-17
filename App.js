/**
 * App.js
 * Componente raíz de Memegram.
 * Envuelve la app con SafeAreaProvider, define el estilo de la barra de estado
 * y carga la navegación principal (AppNavigator).
 */
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, GrandHotel_400Regular } from '@expo-google-fonts/grand-hotel';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [fuentesListas, errorFuentes] = useFonts({ GrandHotel_400Regular });

  // Si la fuente falla igual se abre la app (con la fuente por defecto)
  if (!fuentesListas && !errorFuentes) {
    return <View style={{ flex: 1, backgroundColor: '#000000' }} />;
  }

  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}