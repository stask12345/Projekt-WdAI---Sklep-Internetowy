import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Container, Typography, Paper, Box, CircularProgress, 
  Accordion, AccordionSummary, AccordionDetails, Divider, Grid, Chip
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // przekieruj jeśli niezalogowany
    if (!loading && !user) navigate('/login');

    if (user) {
      axios.get('http://localhost:5000/api/orders')
        .then((res) => {
          setOrders(res.data);
          setLoadingData(false);
        })
        .catch((err) => {
          console.error("Błąd pobierania historii", err);
          setLoadingData(false);
        });
    }
  }, [user, loading, navigate]);

  if (loading || loadingData) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  return (
    <Container maxWidth="md" sx={{ mt: 4, pb: 8 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
        Historia Zamówień
      </Typography>

      {orders.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">Nie masz jeszcze żadnych zamówień.</Typography>
        </Paper>
      ) : (
        <Box>
          {orders.map((order) => (
            <Accordion key={order._id} defaultExpanded={false} sx={{ mb: 2, borderRadius: 2, overflow: 'hidden' }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ bgcolor: '#f5f5f5' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', mr: 2 }}>
                  <Box>
                    <Typography fontWeight="bold">Zamówienie #{order._id.slice(-6).toUpperCase()}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.createdAt).toLocaleDateString()} | {new Date(order.createdAt).toLocaleTimeString()}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography fontWeight="bold" color="secondary.main">${order.totalAmount.toFixed(2)}</Typography>
                    <Chip label={order.status} size="small" color="success" variant="outlined" sx={{ mt: 0.5 }} />
                  </Box>
                </Box>
              </AccordionSummary>
              
              <AccordionDetails>
                <Grid container spacing={2}>
                  {order.products.map((prod, index) => (
                    <Grid item xs={12} key={index}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <img src={prod.image} alt={prod.title} style={{ width: 40, height: 40, objectFit: 'contain' }} />
                          <Box>
                            <Typography variant="body2" fontWeight="bold">{prod.title}</Typography>
                            <Typography variant="caption">Ilość: {prod.quantity}</Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" fontWeight="bold">
                          ${(prod.price * prod.quantity).toFixed(2)}
                        </Typography>
                      </Box>
                      {index < order.products.length - 1 && <Divider sx={{ my: 1 }} />}
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default OrdersPage;