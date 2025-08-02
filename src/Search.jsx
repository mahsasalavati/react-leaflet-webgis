import React, { useEffect , useState} from 'react'
import { GeoSearchControl} from 'leaflet-geosearch';
import { OpenStreetMapProvider } from 'leaflet-geosearch/src/index.js';
import { useMap } from 'react-leaflet';
import 'leaflet-geosearch/dist/geosearch.css';


export default function Search() {
    const map=useMap()
  

    useEffect(()=>{
        const provider= new OpenStreetMapProvider();
        const SearchControl= new GeoSearchControl({
            provider:provider,
        });
        map.addControl(SearchControl);
        return ()=> map.removeControl(SearchControl);
    
    },[map])
  return null
}
