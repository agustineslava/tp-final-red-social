import { FlatList, Image, TextInput, View, useWindowDimensions } from 'react-native';
import { estilos } from './styles';

// Para agregar más fotos: copiá el archivo a assets/buscar/ y sumá una línea acá.
// require() necesita la ruta escrita a mano (no se puede armar con variables).
// Ajustá la cantidad de "../" según donde esté este archivo en tu proyecto.
const IMAGENES = [          
  { id: '1', source: require('../../../components/buscar/fotos/img1.jpg') },
  { id: '2', source: require('../../../components/buscar/fotos/img2.jpg') },
  { id: '3', source: require('../../../components/buscar/fotos/img3.jpg') },
  { id: '4', source: require('../../../components/buscar/fotos/img4.jpg') },
  { id: '5', source: require('../../../components/buscar/fotos/img5.jpg') },
  { id: '6', source: require('../../../components/buscar/fotos/img6.jpg') },
  { id: '7', source: require('../../../components/buscar/fotos/img7.jpg') },
  { id: '8', source: require('../../../components/buscar/fotos/img8.jpg') },
  { id: '9', source: require('../../../components/buscar/fotos/img9.jpg') },
  { id: '10', source: require('../../../components/buscar/fotos/img1.jpg') },
  { id: '11', source: require('../../../components/buscar/fotos/img2.jpg') },
  { id: '12', source: require('../../../components/buscar/fotos/img3.jpg') },
  { id: '13', source: require('../../../components/buscar/fotos/img4.jpg') },
  { id: '14', source: require('../../../components/buscar/fotos/img5.jpg') },
  { id: '15', source: require('../../../components/buscar/fotos/img6.jpg') },
  { id: '16', source: require('../../../components/buscar/fotos/img7.jpg') },
  { id: '17', source: require('../../../components/buscar/fotos/img8.jpg') },
  { id: '18', source: require('../../../components/buscar/fotos/img9.jpg') },
];

const COLUMNAS = 3;

export default function SearchScreen() {
  // Ancho de la pantalla / 3 = lado de cada celda cuadrada
  const { width } = useWindowDimensions();
  const lado = width / COLUMNAS;

  const renderItem = ({ item }) => (
    <View style={[estilos.celda, { width: lado, height: lado }]}>
      <Image source={item.source} style={estilos.imagen} resizeMode="cover" />
    </View>
  );

  return (
    <View style={estilos.contenedor}>
      <TextInput
        style={estilos.buscador}
        placeholder="Buscar"
        placeholderTextColor="#8E8E8E"
      />

      <FlatList
        data={IMAGENES}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={COLUMNAS}
      />
    </View>
  );
}