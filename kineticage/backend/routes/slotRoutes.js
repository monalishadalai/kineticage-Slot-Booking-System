const express = require('express');
const { getSlots, createSlot, deleteSlot, getAllSlots } = require('../controllers/slotController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', getSlots);
router.get('/all', protect, adminOnly, getAllSlots);
router.post('/', protect, adminOnly, createSlot);
router.delete('/:id', protect, adminOnly, deleteSlot);

module.exports = router;
