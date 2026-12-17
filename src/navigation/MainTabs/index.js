/**
 * MainTabs.js
 * Barra de pestañas que se ve después de iniciar sesión.
 * Permite moverse entre Home, Buscar y Perfil.
 */

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../../screens/home/HomeScreen';
import SearchScreen from '../../screens/profile/SearchScreen';
import ProfileScreen from '../../screens/profile/ProfileScreen';
import { estilos } from './styles';
import BarraSuperior from '../../components/BarraSuperior';

const Tab = createBottomTabNavigator();


const iconos = {
  Home: { activo: 'home', inactivo: 'home-outline' },
  Buscar: { activo: 'search', inactivo: 'search-outline' },
  Perfil: { activo: 'person-circle', inactivo: 'person-circle-outline' },
};

export default function MainTabs() {
  return (
    <Tab.Navigator
            screenOptions={({ route }) => ({
        headerShown: true,
        header: () => <BarraSuperior mostrarSaludo={route.name === 'Home'} />,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#FFFFFF',
        tabBarStyle: estilos.barra,
        tabBarIcon: ({ focused, color }) => {
          const { activo, inactivo } = iconos[route.name];
          return <Ionicons name={focused ? activo : inactivo} size={26} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Buscar" component={SearchScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
