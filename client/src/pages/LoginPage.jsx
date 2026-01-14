import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Alert, Tab, Tabs } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true); // Przełącznik: true = Logowanie, false = Rejestracja
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (isLogin) {
      // LOGOWANIE
      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate('/'); // Przekieruj na główną
      } else {
        setError(result.message);
      }
    } else {
      // REJESTRACJA
      const result = await register(formData.name, formData.email, formData.password);
      if (result.success) {
        setSuccessMsg('Rejestracja udana! Możesz się zalogować.');
        setIsLogin(true); // Przełącz na zakładkę logowania
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        
        <Tabs 
          value={isLogin ? 0 : 1} 
          onChange={(e, val) => { setIsLogin(val === 0); setError(''); }}
          variant="fullWidth" 
          indicatorColor="secondary" 
          textColor="secondary"
          sx={{ mb: 3 }}
        >
          <Tab label="Logowanie" />
          <Tab label="Rejestracja" />
        </Tabs>

        <Typography variant="h5" align="center" gutterBottom fontWeight="bold">
          {isLogin ? 'Witaj ponownie' : 'Dołącz do nas'}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <TextField
              fullWidth
              label="Imię i Nazwisko"
              name="name"
              margin="normal"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          <TextField
            fullWidth
            label="Adres Email"
            name="email"
            type="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Hasło"
            name="password"
            type="password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button 
            type="submit" 
            fullWidth 
            variant="contained" 
            color="secondary" 
            size="large"
            sx={{ mt: 3, color: 'white', fontWeight: 'bold' }}
          >
            {isLogin ? 'Zaloguj się' : 'Zarejestruj się'}
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;