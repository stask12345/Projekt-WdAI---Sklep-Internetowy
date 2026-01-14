require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//importuję endpoity z plików
const authRoute = require('./routes/auth');
const reviewsRoute = require('./routes/reviews');
const ordersRoute = require('./routes/orders');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Połączenie z Bazą Danych
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Połączono z MongoDB Atlas'))
  .catch((err) => console.error('Błąd połączenia z bazą:', err));

app.use('/api/auth', authRoute);
app.use('/api/reviews', reviewsRoute);
app.use('/api/orders', ordersRoute);
// Start serwera
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});