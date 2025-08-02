import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';
// import 'leaflet-gpx';
// import 'leaflet-omnivore';
// import shp from 'shpjs';
import { Box, Button } from '@mui/material';
import L from 'leaflet';
import 'leaflet-better-filelayer'


export default function ImportData() {

const map = useMap();

  useEffect(() => {
    if (!map) return;

    const fileLayerControl = new L.Control.BetterFileLayer({
      fitBounds: true,
      layerOptions: {
        style: { color: 'red', weight: 2 },
        pointToLayer: function (feature, latlng) {
          return L.circleMarker(latlng, { radius: 8, fillColor: 'red' });
        },
      },
      fileSizeLimit: 1024 * 1024 * 10, // 10GB
      formats: [
        '.geojson',
        '.kml',
        '.gpx',
        '.csv',
        '.json'
      ],
    });

    fileLayerControl.addTo(map);

    return () => {
      map.removeControl(fileLayerControl);
    };
  }, [map]);

  return null;
  

  return (
    <>
    </>
  )
}
