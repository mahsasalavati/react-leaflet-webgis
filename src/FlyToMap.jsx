import React from 'react';
import { useMap } from "react-leaflet/hooks";


export default function FlyToMap({ position }) {
    const map = useMap();
  if (position) {
    map.setView(position, 12);
  }
  return null
}
