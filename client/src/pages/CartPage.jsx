import React, { useEffect, useState } from 'react';
import { 
  Container, Typography, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Button, Box, CircularProgress, Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [orderProcessing, setOrderProcessing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const handleCheckout = async () => {
    setOrderProcessing(true);
    try {
      const formattedProducts = cartItems.map(item => ({
        productId: item.id,
        title: item.title,
        quantity: item.quantity,
        price: item.price,
        image: item.image
      }));

      // wysyłanie zamówienia
      await axios.post('http://localhost:5000/api/orders', {
        products: formattedProducts,
        totalAmount: cartTotal
      });
      
      clearCart();
      alert("Zamówienie złożone pomyślnie!");
      navigate('/orders'); 
      
    } catch (error) {
      console.error("Szczegóły błędu:", error.response?.data || error.message);
      alert(`Wystąpił błąd: ${error.response?.data?.message || "Sprawdź konsolę (F12)"}`);
      setOrderProcessing(false);
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress color="secondary" /></Box>;
  if (!user) return null;

  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>Twój koszyk jest pusty</Typography>
        <Button variant="contained" color="secondary" component={Link} to="/" sx={{ mt: 2, color: 'white' }}>
          Wróć do sklepu
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, pb: 8 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">Twój Koszyk</Typography>
      
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: '#eceff1' }}>
            <TableRow>
              <TableCell>Produkt</TableCell>
              <TableCell align="right">Cena</TableCell>
              <TableCell align="center">Ilość</TableCell>
              <TableCell align="right">Suma</TableCell>
              <TableCell align="center">Akcje</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell component="th" scope="row" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <img src={item.image} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain' }} />
                  <Typography variant="body2" sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 'bold' }}>
                    {item.title}
                  </Typography>
                </TableCell>
                <TableCell align="right">${item.price.toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, -1)}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ mx: 2, fontWeight: 'bold' }}>{item.quantity}</Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, 1)}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => removeFromCart(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <Typography variant="h5" gutterBottom>
          Suma całkowita: <b>${cartTotal.toFixed(2)}</b>
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Button color="error" onClick={clearCart} sx={{ mr: 2 }} disabled={orderProcessing}>
            Wyczyść koszyk
          </Button>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large" 
            onClick={handleCheckout}
            disabled={orderProcessing}
            sx={{ color: 'white', px: 4, py: 1, fontWeight: 'bold' }}
          >
            {orderProcessing ? <CircularProgress size={24} color="inherit" /> : "Kupuję i płacę"}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default CartPage;