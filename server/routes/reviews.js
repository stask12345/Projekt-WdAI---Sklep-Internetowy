const router = require('express').Router();
const Review = require('../models/Review');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// Dodaj opinie
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const userId = req.user.id; // Z tokena JWT

    // sprawdzanie czy ten użytkownik ma już opinie tego produktu
    const existingReview = await Review.findOne({ productId, userId });
    if (existingReview) {
      return res.status(400).json({ message: 'Możesz dodać tylko jedną opinię do tego produktu.' });
    }
    const user = await User.findById(userId);

    // zapisywanie opinii
    const newReview = new Review({
      productId,
      userId,
      userName: user.name,
      rating,
      comment
    });

    await newReview.save();
    res.status(201).json(newReview);

  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera', error });
  }
});

// Pobranie opinii dla produktu
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

// usuń opinie
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Opinia nie istnieje' });

    // sprawdzanie czy admin
    if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Brak uprawnień do usunięcia tej opinii.' });
    }

    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: 'Opinia usunięta.' });

  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

module.exports = router;