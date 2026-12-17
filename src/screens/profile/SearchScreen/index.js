/**
 * SearchScreen.js
 * Pantalla Buscar de Memegram.
 * Muestra las imágenes de exploreData en una grilla de 3 columnas.
 */

import { useState } from 'react';
import { View } from 'react-native';
import BarraBusqueda from '../../../components/buscar/BarraBusqueda';
import GrillaImagenes from '../../../components/buscar/GrillaImagenes';
import VistaPreviaImagen from '../../../components/buscar/VistaPreviaImagen';
import { IMAGENES } from './datos';
import { estilos } from './styles';

export default function SearchScreen() {
  // Publicación abierta (null = ninguna, Modal cerrado)
  const [seleccionada, setSeleccionada] = useState(null);

  return (
    <View style={estilos.contenedor}>
      <BarraBusqueda />
      <GrillaImagenes data={IMAGENES} onAbrir={setSeleccionada} />
      <VistaPreviaImagen
        publicacion={seleccionada}
        onCerrar={() => setSeleccionada(null)}
      />
    </View>
  );
}
