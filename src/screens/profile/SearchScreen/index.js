import { useState } from 'react';
import { View } from 'react-native';
import BarraBusqueda from '../../../components/buscar/BarraBusqueda';
import GrillaImagenes from '../../../components/buscar/GrillaImagenes';
import VistaPreviaImagen from '../../../components/buscar/VistaPreviaImagen';
import { IMAGENES } from './datos';
import { estilos } from './styles';

export default function SearchScreen() {
  // Imagen que se está previsualizando (null = ninguna)
  const [seleccionada, setSeleccionada] = useState(null);

  return (
    <View style={estilos.contenedor}>
      <BarraBusqueda />
      <GrillaImagenes
        data={IMAGENES}
        onMantener={setSeleccionada}
        onSoltar={() => setSeleccionada(null)}
      />
      <VistaPreviaImagen imagen={seleccionada} />
    </View>
  );
}
