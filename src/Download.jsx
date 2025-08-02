import React, { useEffect } from 'react'
import "leaflet-easyprint";
import { useMap } from 'react-leaflet';
import L from "leaflet";



export default function Download() {
    const map=useMap()

    useEffect(()=>{
        if(!map) return;
        const print= L.easyPrint({
        sizeModes: ['Current', 'A4Portrait', 'A4Landscape'],
        position:'topleft'	,
        filename:'map'	,

    }).addTo(map)

    return()=>{
        map.removeControl(print)
    };

    },[map])

    

  return (
    <>
      
    </>
  )
}
