import React, { useState } from "react";
import { Marker, Popup } from "react-leaflet";
import { MapContainer } from "react-leaflet/MapContainer";
import { TileLayer } from "react-leaflet/TileLayer";
import "leaflet/dist/leaflet.css";
import { Box, Stack, Toolbar } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { GeoJSON } from "react-leaflet";
import FlyToMap from "./FlyToMap";
import Navbar from "./NavBar";
import Layer from "./Layer";
import { LayersControl } from "react-leaflet";
import Search from "./Search";
import Download from "./Download";
import Draw from "./Draw";
import ImportData from "./ImportData";



const { BaseLayer } = LayersControl;

export default function Map() {


  return (
    <>
      <Box>
        <Navbar />
        <Toolbar />
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <MapContainer
            style={{ width: "100%", height: "calc(100vh - 64px)" }}
            center={[36.29, 59.6]}
            zoom={13}
            scrollWheelZoom={true}
          >
            <Search/>
            <Download/>
            <Draw/>
            <ImportData/>
            <LayersControl position="topright" >
              <BaseLayer checked name="OpenStreetMap" >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />
              </BaseLayer>
              <BaseLayer  name="Esri Satellite">
                <TileLayer
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                  attribution="Tiles &copy; Esri"
                />
              </BaseLayer>
              <BaseLayer  name="OpenTopoMap">
                <TileLayer
                  url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
                  
                />
              </BaseLayer>
            </LayersControl>
            
          </MapContainer>
        </Box>
      </Box>
    </>
  );
}
