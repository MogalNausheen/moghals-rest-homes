
const express = require('express');
const router = express.Router();

const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');

// POST: Create a new booking enquiry
router.post('/', async (req, res) => {
  try {
    const {
      guestName,
      phone,
      email,
      room,
      checkIn,
      checkOut,
      guests,
      message
    } = req.body;

    // Validate dates
    if (new Date(checkOut) <= new Date(checkIn)) {
      return res.status(400).json({
        message: 'Check-out must be after check-in.'
      });
    }

    // Create booking
    const newBooking = new Booking({
      guestName,
      phone,
      email,
      room,
      checkIn,
      checkOut,
      guests,
      message
    });

    const savedBooking = await newBooking.save();

    res.status(201).json({
      message: 'Booking enquiry submitted successfully!',
      booking: savedBooking
    });

  } catch (error) {
    res.status(400).json({
      message: 'Unable to submit booking enquiry.',
      error: error.message
    });
  }
});

// GET: Get all booking enquiries
router.get('/', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json(bookings);

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch bookings.',
      error: error.message
    });
  }
});

// PATCH: Update booking status
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ['Confirmed', 'Rejected'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid booking status.'
      });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
    
      { returnDocument: 'after', runValidators: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({
        message: 'Booking not found.'
      });
    }

    res.status(200).json({
      message: 'Booking status updated successfully!',
      booking: updatedBooking
    });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to update booking status.',
      error: error.message
    });
  }
});

module.exports = router;
