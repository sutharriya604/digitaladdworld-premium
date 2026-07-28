// routes/auth.routes.js
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { body } = require('express-validator')
const { db, auth: firebaseAuth } = require('../config/firebase')
const validate = require('../middleware/validate')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'

// POST /api/auth/register
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('A valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body

    const existing = await db.collection('users').where('email', '==', email).get()
    if (!existing.empty) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    // Create the user in Firebase Authentication
    const userRecord = await firebaseAuth.createUser({ email, password, displayName: name })

    // Store a hashed copy of the password in Firestore too, so the
    // custom /api/auth/login endpoint below can verify credentials
    // without needing the Firebase client SDK.
    const hashedPassword = await bcrypt.hash(password, 10)
    await db.collection('users').doc(userRecord.uid).set({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    })

    res.status(200).json({ message: 'User registered successfully', uid: userRecord.uid })
  })
)

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('A valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body

    const snapshot = await db.collection('users').where('email', '==', email).get()
    if (snapshot.empty) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    let userData
    snapshot.forEach((doc) => {
      userData = { id: doc.id, ...doc.data() }
    })

    const isMatch = await bcrypt.compare(password, userData.password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign({ id: userData.id, email: userData.email }, JWT_SECRET, {
      expiresIn: '1h',
    })

    res.json({ message: 'Login successful', token })
  })
)

module.exports = router
