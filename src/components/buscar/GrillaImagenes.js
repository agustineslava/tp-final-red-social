import { FlatList, useWindowDimensions } from 'react-native';
import ImagenGrilla from './ImagenGrilla';

const COLUMNAS = 3;

export default function GrillaImagenes({ data, onAbrir }) {
  // Ancho de pantalla / 3 = lado de cada celda cuadrada
  const { width } = useWindowDimensions();
  const lado = width / COLUMNAS;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      numColumns={COLUMNAS}
      renderItem={({ item }) => (
        <ImagenGrilla publicacion={item} lado={lado} onAbrir={onAbrir} />
      )}
    />
  );
}
