// routes/users.routes.js
const express = require('express')
const { db } = require('../config/firebase')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

// GET /api/users — list all registered users, newest first
// NOTE: this intentionally strips the hashed password before responding.
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const snapshot = await db.collection('users').orderBy('createdAt', 'desc').get()
    const users = []
    snapshot.forEach((doc) => {
      const { password, ...safe } = doc.data()
      users.push({ id: doc.id, ...safe })
    })
    res.json(users)
  })
)

module.exports = router
