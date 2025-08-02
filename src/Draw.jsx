import React from 'react'
// import { EditControl } from "react-leaflet-draw"
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
// import { FeatureGroup } from 'react-leaflet';
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-draw';


export default function Draw() {
    // const featureGroupRef = useRef(null);


    // const handleCreate = (event) => {
    //     const creatLayer = event.layer;
    //     const geojson = layer.toGeoJSON();

    // }

    // const handleEdit = (event) => {
    //     const editLayer = event.layers
    //     editLayer.eachLayer((layer) => {
    //         const geojson = layer.toGeoJSON();
    //     })

    //     const handleDelete = (event) => {
    //         const deleteLayer = event.layers
    //         deleteLayer.eachLayer((layer) => {
    //             const geojson = layer.toGeoJSON();
    //             console.log("حذف شد:", geojson);
    //         });
    //     }}



    const map = useMap();

    useEffect(() => {
        if (!map) return;

        const drawnItems = new L.FeatureGroup();
        map.addLayer(drawnItems);

        const drawControl = new L.Control.Draw({
            draw: {
                polygon: true,
                rectangle: true,
                circle: true,
                polyline: true,
                marker: true,
            },
            edit: {
                featureGroup: drawnItems,
                remove: true,
                edit: {}
            }
        });

        map.addControl(drawControl);

        //  رویداد ایجاد
        map.on(L.Draw.Event.CREATED, (event) => {
            const layer = event.layer;
            drawnItems.addLayer(layer);
        });

        //  رویداد ویرایش
        map.on(L.Draw.Event.EDITED, (event) => {
            const layers = event.layers;
            layers.eachLayer((layer) => {
            });
        });

        //  رویداد حذف
        map.on(L.Draw.Event.DELETED, (event) => {
            const layers = event.layers;
            layers.eachLayer((layer) => {
            });
        });

        return () => {
            map.removeControl(drawControl);
        };
    }, [map]);


    return null
}
