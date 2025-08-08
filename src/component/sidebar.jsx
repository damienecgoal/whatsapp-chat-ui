import React, { useState } from 'react';
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme
} from '@mui/material';
import {
  ChevronLeft,
  Menu,
  Home as HomeIcon,
  Devices as DevicesIcon,
  Analytics as AnalyticsIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';

const Sidebar = ({ 
  width = 240,
  items = [
    { text: 'Dashboard', icon: <HomeIcon /> },
    { text: 'Devices', icon: <DevicesIcon /> },
    { text: 'Analytics', icon: <AnalyticsIcon /> },
    { text: 'Settings', icon: <SettingsIcon /> }
  ]
}) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <>
      {/* Toggle Button (fixed position) */}
      <IconButton
        onClick={toggleDrawer}
        sx={{
          position: 'fixed',
          left: open ? width + 8 : 8,
          top: 8,
          zIndex: theme.zIndex.drawer + 1,
          transition: theme.transitions.create(['left'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen
          })
        }}
      >
        {open ? <ChevronLeft /> : <Menu />}
      </IconButton>

      {/* Sidebar Drawer (persistent, non-overlay) */}
      <Drawer
        variant="persistent"
        open={open}
        sx={{
          width,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width,
            boxSizing: 'border-box',
            position: 'relative'
          },
        }}
      >
        {/* Empty header to match button height */}
        <Box sx={{ height: 48 }} />

        <Divider />

        {/* Navigation Items */}
        <List>
          {items.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Sidebar;
