import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Container, Grid, Typography, Button, Box, Rating, CircularProgress, 
  Breadcrumbs, TextField, Tabs, Tab, Divider, Chip, Paper, Alert,
  List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonIcon from '@mui/icons-material/Person';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();

  // Stany produktu
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  // Stany opinii
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // Pobieranie danych
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Pobierz produkt z FakeStoreAPI
        const productRes = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(productRes.data);

        // Pobierz opinie z Backendu
        try {
            const reviewsRes = await axios.get(`http://localhost:5000/api/reviews/${id}`);
            setReviews(reviewsRes.data);
        } catch (err) {
            console.error("Błąd pobierania opinii (czy backend działa?):", err);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Dodawanie opinii
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError("");
    setReviewSuccess("");

    if (!user) {
        setReviewError("Musisz być zalogowany, aby dodać opinię.");
        return;
    }

    try {
        const res = await axios.post('http://localhost:5000/api/reviews', {
            productId: id,
            rating: newRating,
            comment: newComment
        });

        setReviews([res.data, ...reviews]);
        setReviewSuccess("Opinia dodana pomyślnie!");
        setNewComment("");
        setNewRating(5);
    } catch (err) {
        setReviewError(err.response?.data?.message || "Błąd dodawania opinii.");
    }
  };

  // Usuwanie opinii
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Czy na pewno chcesz usunąć tę opinię?")) return;

    try {
        await axios.delete(`http://localhost:5000/api/reviews/${reviewId}`);
        setReviews(reviews.filter(r => r._id !== reviewId));
    } catch (err) {
        alert(err.response?.data?.message || "Błąd usuwania.");
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
        addToCart(product);
    }
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress color="secondary" /></Box>;
  if (!product) return <Typography>Nie znaleziono produktu.</Typography>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 4 }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'gray' }}>Sklep</Link>
        <Typography color="text.primary">{product.category}</Typography>
        <Typography color="text.primary" sx={{ fontWeight: 'bold' }}>
            {product.title.substring(0, 30)}...
        </Typography>
      </Breadcrumbs>

      <Paper elevation={0} sx={{ p: 4, bgcolor: 'white', borderRadius: 2 }}>
        <Grid container spacing={6}>
          {/* LEWA STRONA - ZDJĘCIE */}
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              display: 'flex', justifyContent: 'center', alignItems: 'center', 
              height: '400px', p: 2, border: '1px solid #eee', borderRadius: 2 
            }}>
              <img 
                src={product.image} 
                alt={product.title} 
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
              />
            </Box>
          </Grid>

          {/* PRAWA STRONA - INFO */}
          <Grid item xs={12} md={6}>
            <Chip label={product.category} color="secondary" variant="outlined" size="small" sx={{ mb: 2 }} />
            <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
              {product.title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating.rate} readOnly precision={0.5} />
              <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                ({product.rating.count} głosów z API)
              </Typography>
            </Box>

            <Typography variant="h3" color="secondary.main" fontWeight="bold" sx={{ mb: 3 }}>
              ${product.price}
            </Typography>
            
            <Divider sx={{ mb: 3 }} />
            <Typography variant="body1" paragraph sx={{ color: 'text.secondary' }}>
              {product.description}
            </Typography>

            {/* Inputy Koszyka */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 4 }}>
              <TextField
                type="number"
                label="Ilość"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                InputProps={{ inputProps: { min: 1 } }}
                size="small"
                sx={{ width: 80 }}
              />
              <Button 
                variant="contained" 
                color="secondary" 
                size="large"
                startIcon={<AddShoppingCartIcon />}
                onClick={handleAddToCart}
                sx={{ flexGrow: 1, color: 'white', py: 1.5, fontWeight: 'bold' }}
              >
                Dodaj do koszyka
              </Button>
            </Box>
            {addedSuccess && <Alert severity="success" sx={{ mt: 2 }}>Produkt dodany do koszyka!</Alert>}
          </Grid>
        </Grid>

        {/* SEKCJA OPINII */}
        <Box sx={{ mt: 8 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} textColor="secondary" indicatorColor="secondary">
                    <Tab label={`Opinie Użytkowników (${reviews.length})`} />
                    <Tab label="Opis Techniczny" />
                </Tabs>
            </Box>
            
            <Box sx={{ p: 3 }}>
                {tabValue === 0 && (
                    <Grid container spacing={4}>
                        {/* Formularz opinii */}
                        <Grid item xs={12} md={5}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">Dodaj swoją opinię</Typography>
                            {user ? (
                                <form onSubmit={handleSubmitReview}>
                                    <Box sx={{ mb: 2 }}>
                                        <Typography component="legend">Twoja ocena:</Typography>
                                        <Rating 
                                            name="simple-controlled"
                                            value={newRating}
                                            onChange={(event, newValue) => setNewRating(newValue)}
                                        />
                                    </Box>
                                    <TextField
                                        label="Napisz co myślisz o produkcie..."
                                        multiline
                                        rows={4}
                                        fullWidth
                                        variant="outlined"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        required
                                        sx={{ mb: 2 }}
                                    />
                                    {reviewError && <Alert severity="error" sx={{ mb: 2 }}>{reviewError}</Alert>}
                                    {reviewSuccess && <Alert severity="success" sx={{ mb: 2 }}>{reviewSuccess}</Alert>}
                                    
                                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ color: 'white' }}>
                                        Wyślij opinię
                                    </Button>
                                </form>
                            ) : (
                                <Alert severity="info">
                                    <Link to="/login" style={{ fontWeight: 'bold', color: 'inherit' }}>Zaloguj się</Link>, aby dodać opinię.
                                </Alert>
                            )}
                        </Grid>

                        {/* 2. LISTA OPINII */}
                        <Grid item xs={12} md={7}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">Ostatnie recenzje</Typography>
                            {reviews.length === 0 ? (
                                <Typography color="text.secondary">Brak opinii dla tego produktu. Bądź pierwszy!</Typography>
                            ) : (
                                <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                                    {reviews.map((review) => (
                                        <React.Fragment key={review._id}>
                                            <ListItem alignItems="flex-start" 
                                                secondaryAction={
                                                    /* Przycisk usuwania dla autora lub Admina */
                                                    user && (user.id === review.userId || user.role === 'admin') && (
                                                        <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteReview(review._id)}>
                                                            <DeleteIcon color="error" />
                                                        </IconButton>
                                                    )
                                                }
                                            >
                                                <ListItemAvatar>
                                                    <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                                        <PersonIcon />
                                                    </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                    primary={
                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography fontWeight="bold">{review.userName}</Typography>
                                                            <Rating value={review.rating} size="small" readOnly />
                                                        </Box>
                                                    }
                                                    secondary={
                                                        <>
                                                            <Typography variant="body2" color="text.primary" sx={{ mt: 1 }}>
                                                                {review.comment}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                                                                {new Date(review.createdAt).toLocaleDateString()}
                                                            </Typography>
                                                        </>
                                                    }
                                                />
                                            </ListItem>
                                            <Divider variant="inset" component="li" />
                                        </React.Fragment>
                                    ))}
                                </List>
                            )}
                        </Grid>
                    </Grid>
                )}

                {tabValue === 1 && (
                    <Typography>
                        Tutaj znajduje się specyfikacja techniczna produktu (Mock).
                    </Typography>
                )}
            </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProductDetailsPage;