import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <AppBar position="sticky" sx={{ bgcolor: 'primary.main' }}>
      <Toolbar>
        {/* Logo Sklepu */}
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#ffca28' }}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>MÓJ SKLEP</Link>
        </Typography>

        {/* Prawa strona nawigacji */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button color="inherit" component={Link} to="/">Produkty</Button>
          
          <IconButton color="inherit" component={Link} to="/cart" sx={{ mx: 1 }}>
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {/* Napisz czy zalogowany */}
          {user ? (
            <>
            <Button color="inherit" component={Link} to="/orders">Historia</Button>
            {user.role === 'admin' && (
            <Button 
              variant="contained" 
              color="error" 
              component={Link} 
              to="/admin" 
              size="small" 
              sx={{ mx: 1, fontWeight: 'bold' }}
            >
              Panel Admina
            </Button>
          )}
              <Chip 
                icon={<PersonIcon />} 
                label={user.name} 
                color="default" 
                sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', mx: 1 }} 
              />
              <Button 
                variant="outlined" 
                color="secondary" 
                startIcon={<LogoutIcon />}
                onClick={logout}
                size="small"
              >
                Wyloguj
              </Button>
            </>
          ) : (
            <Button variant="contained" color="secondary" component={Link} to="/login" sx={{ color: 'white' }}>
              Zaloguj
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;