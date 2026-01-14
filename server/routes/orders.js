const router = require('express').Router();
const Order = require('../models/Order');
const authMiddleware = require('../middleware/authMiddleware');

// tworzenie zamówienia
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    const newOrder = new Order({
      userId: req.user.id,
      products,
      totalAmount
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Błąd podczas składania zamówienia', error });
  }
});

// 2pobranie historii zamówienia konkretnego użytkownika
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Błąd pobierania historii', error });
  }
});

router.get('/admin/all', authMiddleware, async (req, res) => {
  try {
    // czy admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Brak uprawnień administratora.' });
    }

    // Pobierz wszystkie zamówienia
    const orders = await Order.find()
      .populate('userId', 'name email') // wyciąga imię i email kupującego
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera', error });
  }
});

module.exports = router;