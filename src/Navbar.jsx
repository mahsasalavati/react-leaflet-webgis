import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuIcon from "@mui/icons-material/Menu";
import LayersIcon from "@mui/icons-material/Layers";
import InfoIcon from "@mui/icons-material/Info";
import MapIcon from "@mui/icons-material/Map";
import { Button } from "@mui/material";

const pages = [
  { label: "نقشه", icon: <MapIcon />, onClick: () => console.log("Map clicked") },
  { label: "لایه‌ها", icon: <LayersIcon />, onClick: () => console.log("Layers clicked") },
  { label: "درباره ما", icon: <InfoIcon />, onClick: () => console.log("About clicked") },
];

export default function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar  sx={{ backgroundColor: "#2E7D32" }}>
      <Toolbar>
        {/* Logo or title */}
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ mr: 2, display: { xs: "none", md: "flex" }, fontWeight: "bold" }}
        >
          WebGIS
        </Typography>

        {/* Menu icon for mobile */}
        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
          <IconButton size="large" onClick={handleOpenNavMenu} color="inherit">
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            keepMounted
          >
            {pages.map((page) => (
              <MenuItem key={page.label} onClick={() => { page.onClick(); handleCloseNavMenu(); }}>
                <Typography textAlign="center">{page.label}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>

        {/* Title for mobile */}
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, display: { xs: "flex", md: "none" }, fontWeight: "bold" }}
        >
          WebGIS
        </Typography>

        {/* Full menu for desktop */}
        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, justifyContent: "flex-end" }}>
          {pages.map((page) => (
            <Button
              key={page.label}
              onClick={page.onClick}
              startIcon={page.icon}
              sx={{ color: "white", mx: 1 }}
            >
              {page.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
