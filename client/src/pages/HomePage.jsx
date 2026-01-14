import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { 
  Container, 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  CardActions, 
  Button, 
  CircularProgress, 
  Box,
  Rating,
  Chip,
  TextField,
  InputAdornment,
  Stack,
  Fade
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

const HomePage = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); 
  const [loading, setLoading] = useState(true);
  
  // stany filtrów
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/products'),
          axios.get('https://fakestoreapi.com/products/categories')
        ]);

        setProducts(productsRes.data);
        setCategories(['all', ...categoriesRes.data]);
        setLoading(false);
      } catch (error) {
        console.error("Błąd pobierania danych:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // filtrowanie po nazwie i kategorii
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#f5f5f5' }}>
        <CircularProgress color="secondary" size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 8, minHeight: '100vh', bgcolor: '#f4f6f8' }}>
      <Box sx={{ 
        position: 'relative',
        bgcolor: 'primary.main', 
        color: 'white', 
        pt: 8, 
        pb: 12, 
        mb: 6, 
        textAlign: 'center',
        overflow: 'hidden',
        backgroundImage: 'linear-gradient(to bottom right, rgba(38, 50, 56, 0.9), rgba(38, 50, 56, 0.7)), url(https://images.unsplash.com/photo-1472851294608-415105015b99?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '0 0 50% 50% / 20px',
        boxShadow: 4
      }}>
        <Container maxWidth="md">
          <Fade in={true} timeout={1000}>
            <Box>
              <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#ffca28', fontWeight: '800', letterSpacing: 1 }}>
                STORE PREMIUM
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: '600px', mx: 'auto', mb: 4, fontWeight: 300 }}>
                Najlepsze marki, wyselekcjonowane produkty, darmowa dostawa.
              </Typography>
            </Box>
          </Fade>

          {/* Wyszukiwarka */}
          <TextField 
            variant="outlined"
            placeholder="Czego szukasz dzisiaj?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ 
              bgcolor: 'white', 
              borderRadius: 2, 
              width: '100%', 
              maxWidth: '600px',
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'transparent' },
                '&:hover fieldset': { borderColor: 'transparent' },
                '&.Mui-focused fieldset': { borderColor: 'secondary.main' },
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Container>
      </Box>

      <Container maxWidth="xl">
        
        {/* filtry kategorii */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
          <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1, maxWidth: '100%' }}>
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat === "all" ? "Wszystkie" : capitalize(cat)}
                onClick={() => setSelectedCategory(cat)}
                sx={{
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  padding: '10px 5px',
                  cursor: 'pointer',
                  backgroundColor: selectedCategory === cat ? 'secondary.main' : 'white',
                  color: selectedCategory === cat ? 'white' : 'text.primary',
                  border: selectedCategory === cat ? 'none' : '1px solid #e0e0e0',
                  '&:hover': {
                    backgroundColor: selectedCategory === cat ? 'secondary.dark' : '#f5f5f5',
                  }
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* licznik wyników wyszukiwania */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, ml: 2 }}>
          Znaleziono produktów: {filteredProducts.length}
        </Typography>

        {filteredProducts.length === 0 && (
          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Typography variant="h5" color="text.secondary">Nie znaleziono produktów.</Typography>
            <Button variant="text" color="secondary" onClick={() => {setSearchTerm(''); setSelectedCategory('all')}}>
              Wyczyść filtry
            </Button>
          </Box>
        )}

        {/* Lista produktów*/}
        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: 4 
        }}>
          {filteredProducts.map((product) => (
            <Fade in={true} timeout={500} key={product.id}>
              <Card 
                sx={{ 
                  width: '300px', 
                  maxWidth: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 3,
                  bgcolor: 'white',
                  transition: 'all 0.3s ease-in-out',
                  position: 'relative',
                  overflow: 'visible',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.15)'
                  }
                }}
              >
                {/* Oznaczenie BESTSELLER*/}
                {product.rating.rate > 4.5 && (
                  <Chip 
                    icon={<LocalOfferIcon sx={{ fontSize: 16 }} />} 
                    label="BESTSELLER" 
                    color="secondary" 
                    size="small"
                    sx={{ 
                      position: 'absolute', 
                      top: -10, 
                      right: -10, 
                      zIndex: 2,
                      fontWeight: 'bold',
                      boxShadow: 2
                    }} 
                  />
                )}

                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Box sx={{ 
                    height: 240, 
                    width: '100%', 
                    p: 3, 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    borderBottom: '1px solid #f0f0f0'
                  }}>
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.title}
                      sx={{
                        maxHeight: '100%',
                        maxWidth: '100%',
                        objectFit: 'contain',
                        filter: 'multiply'
                      }}
                    />
                  </Box>
                </Link>

                <CardContent sx={{ flexGrow: 1, p: 2 }}>
                  <Typography 
                    variant="caption" 
                    color="text.secondary" 
                    sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.7rem' }}
                  >
                    {product.category}
                  </Typography>

                  <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <Typography 
                      variant="subtitle1" 
                      component="div" 
                      title={product.title}
                      sx={{ 
                        fontWeight: 'bold', 
                        mt: 1,
                        mb: 1,
                        lineHeight: 1.3,
                        height: '2.6em',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        transition: 'color 0.2s',
                        '&:hover': { color: 'secondary.main' }
                      }}
                    >
                      {product.title}
                    </Typography>
                  </Link>

                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Rating value={product.rating.rate} precision={0.5} size="small" readOnly />
                    <Typography variant="body2" color="text.secondary">
                      ({product.rating.count})
                    </Typography>
                  </Stack>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                    <Typography variant="h5" color="text.primary" fontWeight="bold">
                      ${product.price}
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button 
                    variant="contained" 
                    color="secondary"
                    fullWidth 
                    disableElevation
                    startIcon={<AddShoppingCartIcon />}
                    onClick={() => addToCart(product)}
                    sx={{ 
                      color: 'white', 
                      borderRadius: 2,
                      fontWeight: 'bold',
                      textTransform: 'none',
                      py: 1
                    }}
                  >
                    Do Koszyka
                  </Button>
                </CardActions>
              </Card>
            </Fade>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;