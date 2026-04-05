import React, { useContext } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  IconButton,
  Brightness4,
  Brightness7,
} from '@mui/material';
import {
  Dashboard,
  Group,
  Assignment,
  Settings,
} from '@mui/icons-material';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/sidebar.scss';

const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  const menuItems = [
    { label: 'Dashboard', icon: <Dashboard />, path: '/' },
    { label: 'Volunteers', icon: <Group />, path: '/volunteers' },
    { label: 'Projects', icon: <Assignment />, path: '/projects' },
    { label: 'Settings', icon: <Settings />, path: '/settings' },
  ];

  return (
    <Drawer
      variant="permanent"
      className="sidebar"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          marginTop: '64px',
        },
      }}
    >
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
        <IconButton
          onClick={toggleTheme}
          title="Toggle Dark/Light Mode (Sidebar)"
          size="small"
        >
          {isDarkMode ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
      </Box>

      <List>
        {menuItems.map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton component={RouterLink} to={item.path}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;