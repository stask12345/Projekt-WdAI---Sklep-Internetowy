import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Container, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Chip, Box, Grid, Card, CardContent
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminPage = () => {
  const [orders, setOrders] = useState([]);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        navigate('/');
      } else {
        fetchAllOrders();
      }
    }
  }, [user, loading, navigate]);

  const fetchAllOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/admin/all');
      setOrders(res.data);
    } catch (err) {
      console.error("Błąd pobierania danych admina", err);
    }
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalOrders = orders.length;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, pb: 8 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        Panel Administratora
      </Typography>

      {/* statystyki */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6}>
          <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <AttachMoneyIcon fontSize="large" />
              <Box>
                <Typography variant="h6">Całkowity Przychód</Typography>
                <Typography variant="h4" fontWeight="bold">${totalRevenue.toFixed(2)}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card sx={{ bgcolor: 'secondary.main', color: 'white' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ShoppingBagIcon fontSize="large" />
              <Box>
                <Typography variant="h6">Liczba Zamówień</Typography>
                <Typography variant="h4" fontWeight="bold">{totalOrders}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* tabela wszystkich zamówień */}
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Rejestr Sprzedaży
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: '#eceff1' }}>
            <TableRow>
              <TableCell><strong>ID Zamówienia</strong></TableCell>
              <TableCell><strong>Klient</strong></TableCell>
              <TableCell><strong>Data</strong></TableCell>
              <TableCell><strong>Produkty</strong></TableCell>
              <TableCell align="right"><strong>Kwota</strong></TableCell>
              <TableCell align="center"><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order._id} hover>
                <TableCell sx={{ fontFamily: 'monospace' }}>#{order._id.slice(-6).toUpperCase()}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="bold">
                    {order.userId?.name || "Nieznany"}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {order.userId?.email}
                  </Typography>
                </TableCell>
                <TableCell>
                  {new Date(order.createdAt).toLocaleDateString()}
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </Typography>
                </TableCell>
                <TableCell>
                    {order.products.length} szt. 
                    <Typography variant="caption" display="block" color="text.secondary">
                        (np. {order.products[0]?.title.substring(0, 15)}...)
                    </Typography>
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  ${order.totalAmount.toFixed(2)}
                </TableCell>
                <TableCell align="center">
                  <Chip label={order.status} color="success" size="small" variant="outlined" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AdminPage;