// routes/contact.routes.js
const express = require('express')
const { body } = require('express-validator')
const { db } = require('../config/firebase')
const validate = require('../middleware/validate')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

// POST /api/contact — store a contact-form submission
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('A valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const { name, email, message } = req.body
    const docRef = await db.collection('contacts').add({
      name,
      email,
      message,
      createdAt: new Date(),
    })
    res.json({ message: 'Your message has been recorded. Thank you!', id: docRef.id })
  })
)

module.exports = router
